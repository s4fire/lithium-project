import {createContext,useContext,useState,useEffect,type ReactNode} from 'react';
import {initialCommunities,initialRecommendations,initialThreads,type Community,type Recommendation,type Thread,type Queue,type ChatMessage} from '@/lib/demo-data';
import {canSendMessage} from '@/lib/social-rules';
import {toast} from 'sonner';
type Store = {communities:Community[];setCommunities:React.Dispatch<React.SetStateAction<Community[]>>;recs:Recommendation[];setRecs:React.Dispatch<React.SetStateAction<Recommendation[]>>;threads:Thread[];setThreads:React.Dispatch<React.SetStateAction<Thread[]>>;queues:Queue[];setQueues:React.Dispatch<React.SetStateAction<Queue[]>>;messages:Record<string,ChatMessage[]>;send:(key:string,body:string,episode?:number|null)=>boolean;friends:string[];setFriends:React.Dispatch<React.SetStateAction<string[]>>;blocked:string[];setBlocked:React.Dispatch<React.SetStateAction<string[]>>;requests:string[];setRequests:React.Dispatch<React.SetStateAction<string[]>>;sound:boolean;setSound:(v:boolean)=>void;reduced:boolean;setReduced:(v:boolean)=>void;ready:boolean;reset:()=>void};
const Context=createContext<Store|null>(null);
export function SocialProvider({children}:{children:ReactNode}){
 const [communities,setCommunities]=useState(initialCommunities);const [recs,setRecs]=useState(initialRecommendations);const [threads,setThreads]=useState(initialThreads);
 const [queues,setQueues]=useState<Queue[]>([{id:'weekend',name:'Weekend shortlist',visibility:'friends',invites:[],items:[{mediaId:154587,priority:1,done:false,by:'luna'},{mediaId:21519,priority:2,done:false,by:'you'}]}]);
 const [messages,setMessages]=useState<Record<string,ChatMessage[]>>({'luna':[{id:'m1',person:'luna',body:'Hey! Have you started Frieren yet? The animation is something else ✨',time:'10:42 AM',mine:false,episode:null},{id:'m2',person:'you',body:'It’s next on my list! I keep hearing such good things.',time:'10:44 AM',mine:true,episode:null},{id:'m3',person:'luna',body:'You are going to love it. The quiet moments are my favorite.',time:'10:45 AM',mine:false,episode:null}], 'anime-cafe:general':[{id:'c1',person:'kai',body:'What’s everyone’s favorite anime of the season?',time:'10:40 AM',mine:false,episode:null},{id:'c2',person:'luna',body:'Frieren, without a doubt. Every episode feels like a little gift.',time:'10:42 AM',mine:false,episode:null}]});
 const [friends,setFriends]=useState(['luna','kai','yuki','ren']);const [blocked,setBlocked]=useState<string[]>([]);const [requests,setRequests]=useState(['sora']);
 const [sound,setSound]=useState(false);const [reduced,setReduced]=useState(false);const [ready,setReady]=useState(false);
 useEffect(()=>{setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);setReady(true)},[]);
 useEffect(()=>{document.documentElement.dataset['motion']=reduced?'reduced':'full'},[reduced]);
 function send(key:string,body:string,episode:number|null=null){
 const communityId=key.split(':')[0];const community=communities.find(c=>c.id===communityId);
 const accepted=key.includes(':')?!!community?.joined:friends.includes(key);
 if(!canSendMessage(accepted,blocked.includes(key),body)){toast.error('You can only message accepted friends or communities you’ve joined.');return false}
 const item:ChatMessage={id:crypto.randomUUID(),person:'you',body:body.trim(),time:new Date().toLocaleTimeString([],{hour:'numeric',minute:'2-digit'}),mine:true,episode};
 setMessages(current=>({...current,[key]:[...(current[key]??[]),item]}));
 if(sound){const ctx=new AudioContext();const oscillator=ctx.createOscillator();const gain=ctx.createGain();oscillator.connect(gain);gain.connect(ctx.destination);oscillator.frequency.setValueAtTime(740,ctx.currentTime);oscillator.frequency.exponentialRampToValueAtTime(1100,ctx.currentTime+0.09);gain.gain.setValueAtTime(0.025,ctx.currentTime);gain.gain.exponentialRampToValueAtTime(0.001,ctx.currentTime+0.12);oscillator.start();oscillator.stop(ctx.currentTime+0.12);oscillator.onended=()=>{void ctx.close()}}
 return true}
 function reset(){setCommunities(initialCommunities);setRecs(initialRecommendations);setThreads(initialThreads);setQueues([]);setMessages({});setFriends([]);setBlocked([]);setRequests([]);toast.success('Demo social data cleared. No AniList data was changed.')}
 return <Context.Provider value={{communities,setCommunities,recs,setRecs,threads,setThreads,queues,setQueues,messages,send,friends,setFriends,blocked,setBlocked,requests,setRequests,sound,setSound,reduced,setReduced,ready,reset}}>{children}</Context.Provider>
}
export function useSocial(){const c=useContext(Context);if(!c)throw new Error('Social context unavailable');return c}