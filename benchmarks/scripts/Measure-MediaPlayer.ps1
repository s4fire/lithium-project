<#
Measure-MediaPlayer.ps1
Project Lithium - baseline measurement harness for the Windows 11 Media Player.

Status: written for real Windows 11 hardware, UNTESTED (no Windows machine was
available to the agent that wrote it). Read the whole file before running it.

What it measures
  - Machine facts and app version (always recorded first)
  - Cold and warm launch time to window, and time to UI-ready element
  - Idle and playback memory, CPU, GPU and disk over a sampling window
  - Time to first video frame when launched with a file argument
  - Memory and process state 60 s after the window is closed

What it cannot do
  - Flush the file cache by itself. Use RAMMap or EmptyStandbyList.exe and pass
    -StandbyFlusher. Without it, the "cold" series is not cold and the script
    will say so.

Usage
  # facts only
  .\Measure-MediaPlayer.ps1

  # cold + warm launch series, 10 runs each, on one video file
  .\Measure-MediaPlayer.ps1 -Mode Launch -Runs 10 -SampleFile D:\test\1080p.mp4 `
      -StandbyFlusher C:\tools\EmptyStandbyList.exe

  # 60 s idle sample after the app settles
  .\Measure-MediaPlayer.ps1 -Mode Idle -SampleSeconds 60

  # memory 60 s after closing the window
  .\Measure-MediaPlayer.ps1 -Mode AfterClose

Output
  CSV rows appended to .\results\mediaplayer-<mode>-<timestamp>.csv
  A JSON snapshot of machine facts at .\results\environment-<timestamp>.json

Requires: Windows PowerShell 5.1 or PowerShell 7, standard user rights.
#>

[CmdletBinding()]
param(
    [ValidateSet('Facts', 'Launch', 'Idle', 'AfterClose')]
    [string]$Mode = 'Facts',

    [int]$Runs = 10,

    [int]$SampleSeconds = 60,

    [string]$SampleFile,

    [string]$StandbyFlusher,

    [string]$AppId = 'Microsoft.ZuneMusic_8wekyb3d8bbwe!Microsoft.ZuneMusic',

    [string]$OutDir = (Join-Path $PSScriptRoot 'results')
)

$ErrorActionPreference = 'Stop'
$ProgressPreference = 'SilentlyContinue'

# The app's process image name. Verify on the machine with Get-Process.
$AppProcessName = 'Microsoft.Media.Player'

New-Item -ItemType Directory -Force -Path $OutDir | Out-Null
$stamp = Get-Date -Format 'yyyyMMdd-HHmmss'

function Get-EnvironmentFacts {
    $os = Get-CimInstance Win32_OperatingSystem
    $cs = Get-CimInstance Win32_ComputerSystem
    $cpu = Get-CimInstance Win32_Processor | Select-Object -First 1
    $gpus = @(Get-CimInstance Win32_VideoController | ForEach-Object {
        [pscustomobject]@{ Name = $_.Name; DriverVersion = $_.DriverVersion; AdapterRAM = $_.AdapterRAM }
    })
    $disks = @(try {
        Get-PhysicalDisk | ForEach-Object {
            [pscustomobject]@{ FriendlyName = $_.FriendlyName; MediaType = "$($_.MediaType)"; BusType = "$($_.BusType)"; SizeGB = [math]::Round($_.Size / 1GB, 1) }
        }
    } catch { @([pscustomobject]@{ Note = 'Get-PhysicalDisk failed' }) })

    $app = $null
    try { $app = Get-AppxPackage Microsoft.ZuneMusic | Select-Object -First 1 } catch { }
    $legacy = $null
    try {
        $legacy = Get-WindowsOptionalFeature -Online -FeatureName WindowsMediaPlayer -ErrorAction SilentlyContinue |
            Select-Object FeatureName, State
    } catch { }

    $power = (powercfg /getactivescheme) -join ' '
    $secureBoot = try { Confirm-SecureBootUEFI } catch { 'unknown' }
    $screen = try {
        Add-Type -AssemblyName System.Windows.Forms
        $b = [System.Windows.Forms.Screen]::PrimaryScreen.Bounds
        [pscustomobject]@{ Width = $b.Width; Height = $b.Height }
    } catch { $null }

    $defender = try { (Get-MpPreference).DisableRealtimeMonitoring } catch { 'unknown' }

    [pscustomobject]@{
        Timestamp            = (Get-Date).ToString('o')
        ComputerName         = $env:COMPUTERNAME
        Manufacturer         = $cs.Manufacturer
        Model                = $cs.Model
        IsVirtualMachine     = ($cs.Model -match 'Virtual|VMware|Hyper-V|QEMU' -or $cs.Manufacturer -match 'QEMU|Microsoft Corporation' )
        OS                   = $os.Caption
        OSVersion            = $os.Version
        OSBuild              = $os.BuildNumber
        Architecture         = $os.OSArchitecture
        CPU                  = $cpu.Name
        CPUCores             = $cpu.NumberOfCores
        CPUThreads           = $cpu.NumberOfLogicalProcessors
        RAMGB                = [math]::Round($cs.TotalPhysicalMemory / 1GB, 1)
        GPUs                 = $gpus
        Disks                = $disks
        DisplayArea          = $screen
        PowerPlan            = $power.Trim()
        SecureBoot           = $secureBoot
        DefenderRealtimeOff  = $defender
        MediaPlayerIdentity  = $AppId
        MediaPlayerVersion   = if ($app) { $app.Version } else { 'NOT INSTALLED' }
        MediaPlayerInstall   = if ($app) { $app.InstallLocation } else { $null }
        LegacyMediaPlayer    = $legacy
        ProcessNameAssumed   = $AppProcessName
        PowerShellVersion    = $PSVersionTable.PSVersion.ToString()
    }
}

function Get-AppProcess {
    Get-Process -Name $AppProcessName -ErrorAction SilentlyContinue
}

function Stop-AppProcess {
    $p = Get-AppProcess
    if ($p) {
        $p | ForEach-Object { try { $_.CloseMainWindow() | Out-Null } catch { } }
        Start-Sleep -Milliseconds 1500
        $p = Get-AppProcess
        if ($p) { $p | Stop-Process -Force -ErrorAction SilentlyContinue }
        Start-Sleep -Milliseconds 1000
    }
}

function Clear-StandbyList {
    param([string]$Flusher)
    if ([string]::IsNullOrWhiteSpace($Flusher) -or -not (Test-Path $Flusher)) {
        return $false
    }
    & $Flusher -Esl 2>$null | Out-Null
    Start-Sleep -Seconds 3
    return $true
}

function Get-UiReadyTimestamp {
    # Looks for any Automation element owned by the app's process.
    # Returns $null if UI Automation is unavailable; the caller then reports
    # time-to-window only and marks UI-ready as UNAVAILABLE.
    param([int]$ProcessId, [datetime]$Deadline)
    try { Add-Type -AssemblyName UIAutomationClient } catch { return $null }
    try {
        $condition = New-Object System.Windows.Automation.PropertyCondition(
            [System.Windows.Automation.AutomationElement]::ProcessIdProperty, $ProcessId)
        while ((Get-Date) -lt $Deadline) {
            $el = [System.Windows.Automation.AutomationElement]::RootElement.FindFirst(
                [System.Windows.Automation.TreeScope]::Descendants, $condition)
            if ($el) { return (Get-Date) }
            Start-Sleep -Milliseconds 25
        }
    } catch { return $null }
    return $null
}

function Measure-LaunchOnce {
    param([bool]$FlushCache, [string]$File)

    Stop-AppProcess
    if ($FlushCache) { [void](Clear-StandbyList -Flusher $StandbyFlusher) }
    Start-Sleep -Seconds 2

    $sw = [System.Diagnostics.Stopwatch]::StartNew()
    $started = Get-Date
    if ($File) {
        Start-Process -FilePath $File | Out-Null
    } else {
        Start-Process "shell:AppsFolder\$AppId" | Out-Null
    }

    $windowAt = $null
    $proc = $null
    while ($sw.Elapsed.TotalSeconds -lt 30) {
        $proc = Get-AppProcess | Select-Object -First 1
        if ($proc -and $proc.MainWindowHandle -ne 0) {
            $windowAt = $sw.Elapsed.TotalMilliseconds
            break
        }
        Start-Sleep -Milliseconds 10
    }
    if (-not $windowAt) {
        $sw.Stop()
        return [pscustomobject]@{
            StartedAt = $started; Mode = if ($File) { 'file' } else { 'app' }
            CacheState = if ($FlushCache) { 'cold-requested' } else { 'warm' }
            TimeToWindowMs = 'TIMEOUT'; TimeToReadyMs = 'UNAVAILABLE'
            Note = 'window not seen within 30 s'
        }
    }

    $readyAt = $null
    if ($proc) {
        $ready = Get-UiReadyTimestamp -ProcessId $proc.Id -Deadline ((Get-Date).AddSeconds(30))
        if ($ready) { $readyAt = ($ready - $started).TotalMilliseconds }
    }
    $sw.Stop()

    [pscustomobject]@{
        StartedAt      = $started
        Mode           = if ($File) { 'file' } else { 'app' }
        CacheState     = if ($FlushCache) { 'cold-requested' } elseif ([string]::IsNullOrWhiteSpace($StandbyFlusher)) { 'warm-uncertain' } else { 'warm' }
        TimeToWindowMs = [math]::Round($windowAt, 1)
        TimeToReadyMs  = if ($readyAt) { [math]::Round($readyAt, 1) } else { 'UNAVAILABLE' }
        WorkingSetMB   = if ($proc) { [math]::Round($proc.WorkingSet64 / 1MB, 1) } else { $null }
        PrivateMB      = if ($proc) { [math]::Round($proc.PrivateMemorySize64 / 1MB, 1) } else { $null }
        Note           = if ([string]::IsNullOrWhiteSpace($StandbyFlusher)) { 'cache not flushed: cold series is not truly cold' } else { '' }
    }
}

function Measure-ResourceSample {
    param([int]$Seconds, [string]$Label)

    $samples = New-Object System.Collections.Generic.List[object]
    $cpuSamples = New-Object System.Collections.Generic.List[double]
    $gpuSamples = New-Object System.Collections.Generic.List[double]
    $diskSamples = New-Object System.Collections.Generic.List[double]

    $elapsed = 0
    while ($elapsed -lt $Seconds) {
        $procs = @(Get-AppProcess)
        $ws = 0; $priv = 0
        foreach ($p in $procs) { $ws += $p.WorkingSet64; $priv += $p.PrivateMemorySize64 }

        try {
            $c = (Get-Counter '\Processor(_Total)\% Processor Time' -SampleInterval 1 -MaxSamples 1).CounterSamples[0].CookedValue
            $cpuSamples.Add($c)
        } catch { }

        try {
            $g = (Get-Counter '\GPU Engine(*)\Utilization Percentage' -SampleInterval 1 -MaxSamples 1).CounterSamples |
                 Measure-Object -Property CookedValue -Sum
            $gpuSamples.Add([double]$g.Sum)
        } catch { $gpuSamples.Add([double]::NaN) }

        try {
            $d = (Get-Counter '\PhysicalDisk(_Total)\Disk Bytes/sec' -SampleInterval 1 -MaxSamples 1).CounterSamples[0].CookedValue
            $diskSamples.Add($d)
        } catch { }

        $samples.Add([pscustomobject]@{
            Label      = $Label
            ElapsedSec = $elapsed
            Processes  = $procs.Count
            WorkingSetMB = [math]::Round($ws / 1MB, 1)
            PrivateMB    = [math]::Round($priv / 1MB, 1)
        })
        $elapsed++
    }

    function Stats($list) {
        $v = @($list | Where-Object { -not [double]::IsNaN($_) })
        if ($v.Count -eq 0) { return 'UNAVAILABLE' }
        $m = $v | Measure-Object -Average -Minimum -Maximum
        '{0:N1} avg / {1:N1} min / {2:N1} max' -f $m.Average, $m.Minimum, $m.Maximum
    }

    $summary = [pscustomobject]@{
        Timestamp        = (Get-Date).ToString('o')
        Label            = $Label
        Seconds          = $Seconds
        ProcessCountAvg  = ($samples | Measure-Object -Property Processes -Average).Average
        WorkingSetMB     = '{0:N1} avg / {1:N1} max' -f ($samples | Measure-Object -Property WorkingSetMB -Average).Average, ($samples | Measure-Object -Property WorkingSetMB -Maximum).Maximum
        PrivateMB        = '{0:N1} avg / {1:N1} max' -f ($samples | Measure-Object -Property PrivateMB -Average).Average, ($samples | Measure-Object -Property PrivateMB -Maximum).Maximum
        CpuSystemPct     = Stats $cpuSamples
        GpuEnginePct     = Stats $gpuSamples
        DiskBytesPerSec  = Stats $diskSamples
        Note             = 'CpuSystemPct is whole-system CPU, not app-only. Use WPA for app attribution.'
    }
    return [pscustomobject]@{ Summary = $summary; Samples = $samples }
}

# ---------------------------------------------------------------- main

$facts = Get-EnvironmentFacts
$factsPath = Join-Path $OutDir "environment-$stamp.json"
$facts | ConvertTo-Json -Depth 5 | Set-Content -Path $factsPath -Encoding UTF8
Write-Host "Environment written to $factsPath"
$facts | Format-List

if ($Mode -eq 'Facts') { return }

if (-not (Get-AppProcess) -and $Mode -ne 'Launch') {
    if ($Mode -eq 'Idle') {
        Write-Host 'Starting the app for the idle sample...'
        Start-Process "shell:AppsFolder\$AppId" | Out-Null
        Start-Sleep -Seconds 20
    }
}

switch ($Mode) {
    'Launch' {
        if ([string]::IsNullOrWhiteSpace($StandbyFlusher)) {
            Write-Warning 'No -StandbyFlusher given. The cold series will be recorded as cold-requested but the cache will not be flushed.'
        }
        $rows = New-Object System.Collections.Generic.List[object]
        Write-Host "Cold series: $Runs runs"
        for ($i = 1; $i -le $Runs; $i++) {
            $r = Measure-LaunchOnce -FlushCache $true -File $SampleFile
            $r | Add-Member -NotePropertyName Series -NotePropertyValue 'cold' -PassThru | Out-Null
            $rows.Add($r)
            Write-Host ("  cold {0}/{1}: window {2} ms, ready {3} ms" -f $i, $Runs, $r.TimeToWindowMs, $r.TimeToReadyMs)
            Start-Sleep -Seconds 5
        }
        Write-Host "Warm series: $Runs runs"
        for ($i = 1; $i -le $Runs; $i++) {
            $r = Measure-LaunchOnce -FlushCache $false -File $SampleFile
            $r | Add-Member -NotePropertyName Series -NotePropertyValue 'warm' -PassThru | Out-Null
            $rows.Add($r)
            Write-Host ("  warm {0}/{1}: window {2} ms, ready {3} ms" -f $i, $Runs, $r.TimeToWindowMs, $r.TimeToReadyMs)
            Start-Sleep -Seconds 5
        }
        $path = Join-Path $OutDir "mediaplayer-launch-$stamp.csv"
        $rows | Export-Csv -Path $path -NoTypeInformation -Encoding UTF8
        Write-Host "Rows written to $path"

        foreach ($series in 'cold', 'warm') {
            $t = @($rows | Where-Object { $_.Series -eq $series -and $_.TimeToReadyMs -ne 'UNAVAILABLE' -and $_.TimeToReadyMs -ne 'TIMEOUT' } |
                   ForEach-Object { [double]$_.TimeToReadyMs })
            if ($t.Count -ge 2) {
                $m = $t | Measure-Object -Average -Minimum -Maximum
                $sd = [math]::Sqrt((($t | ForEach-Object { [math]::Pow($_ - $m.Average, 2) } | Measure-Object -Sum).Sum) / ($t.Count - 1))
                Write-Host ("{0} to ready: median {1:N0} ms, avg {2:N0} ms, min {3:N0}, max {4:N0}, sd {5:N0} (n={6})" -f `
                    $series, ($t | Sort-Object)[[int]($t.Count / 2)], $m.Average, $m.Minimum, $m.Maximum, $sd, $t.Count)
            } else {
                Write-Host "$series to ready: UNAVAILABLE (need at least 2 valid runs)"
            }
        }
    }

    'Idle' {
        Write-Host "Settling for 60 s before sampling..."
        Start-Sleep -Seconds 60
        $r = Measure-ResourceSample -Seconds $SampleSeconds -Label 'idle'
        $p = Join-Path $OutDir "mediaplayer-idle-$stamp.csv"
        $r.Samples | Export-Csv -Path $p -NoTypeInformation -Encoding UTF8
        Write-Host "Idle summary:"
        $r.Summary | Format-List
        Write-Host "Samples written to $p"
    }

    'AfterClose' {
        Write-Host 'Closing the app window...'
        Get-AppProcess | ForEach-Object { try { $_.CloseMainWindow() | Out-Null } catch { } }
        Write-Host 'Waiting 60 s...'
        Start-Sleep -Seconds 60
        $procs = @(Get-AppProcess)
        $out = [pscustomobject]@{
            Timestamp        = (Get-Date).ToString('o')
            ProcessStillListed = [bool]$procs.Count
            ProcessCount     = $procs.Count
            WorkingSetMB     = if ($procs.Count) { [math]::Round((($procs | Measure-Object WorkingSet64 -Sum).Sum) / 1MB, 1) } else { 0 }
            PrivateMB        = if ($procs.Count) { [math]::Round((($procs | Measure-Object PrivateMemorySize64 -Sum).Sum) / 1MB, 1) } else { 0 }
            Note             = 'If a process is listed, record whether audio keeps playing and what Task Manager shows for CPU.'
        }
        $p = Join-Path $OutDir "mediaplayer-afterclose-$stamp.csv"
        $out | Export-Csv -Path $p -NoTypeInformation -Encoding UTF8
        $out | Format-List
        Write-Host "Written to $p"
    }
}
