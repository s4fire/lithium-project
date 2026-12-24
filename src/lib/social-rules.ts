export function canSendMessage(accepted:boolean,blocked:boolean,body:string){return accepted&&!blocked&&body.trim().length>0&&body.trim().length<=2000}
export function canJoinCommunity(banned:boolean){return !banned}
export function shouldInsertPlanning(existing:boolean){return !existing}
export function validateEmoji(type:string,size:number,width:number,height:number){return ['image/png','image/webp','image/gif'].includes(type)&&size<=256*1024&&width<=128&&height<=128}