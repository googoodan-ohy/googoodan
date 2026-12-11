// 해설·문제 속 기호식 표기를 문제집 말투로 바꾼다. 수식은 $...$ 안에 있다.
function bookText(t){
 if(typeof t!=='string'||!/gcd|lcm|\\lfloor|\\lceil|==/.test(t))return t;
 const FN='(\\\\operatorname\\{(?:lcm|gcd)\\}|\\\\(?:text|mathrm)\\{(?:lcm|gcd)\\}|\\\\gcd|\\\\lcm)';
 const CALL=new RegExp('^\\s*(?:([a-zA-Z])\\s*=\\s*)?'+FN+'\\s*\\(([^()]*)\\)\\s*(?:=\\s*([^=]+?))?\\s*$');
 const ANY=new RegExp(FN+'\\s*\\(([^()]*)\\)','g');
 const FLOOR=/^\s*\\lfloor\s*(?:\\d?frac\{(\d+)\}\{(\d+)\}|(\d+)\s*(?:\\div|\/)\s*(\d+))\s*\\rfloor\s*(?:=\s*(\d+))?\s*$/;
 const CEIL=/^\s*a_n\s*=\s*2\s*\\lceil\s*n\s*\/\s*2\s*\\rceil\s*$/;
 const word=f=>f.includes('lcm')?'최소공배수':'최대공약수';
 const p=t.split('$');let o=p[0];
 for(let i=1;i<p.length;i+=2){
  const s=p[i],after=p[i+1]===undefined?'':p[i+1];let m,r=null;
  if((m=s.match(CALL))){
   const [,v,f,args,val]=m,name=word(f),a=args.split(',').map(x=>'$'+x.trim()+'$').join(', '),list=a+'의 '+name;
   if(val===undefined)r=(v?'$'+v+'$는 ':'')+list;
   else{const V='$'+val+'$';
    if(v)r='$'+v+'$는 '+list+'인 '+V;
    else if(new RegExp(name+'\\s*$').test(o))r=V;
    else if(val.trim()==='1'&&name==='최대공약수')r=a+'이 서로소';
    else if(/[은는]\s*$/.test(o))r=list+'인 '+V;
    else if(/^의/.test(after))r=list+' '+V;
    else if(/^(일|분|초|시간|년|개월) 후/.test(after))r=list+'인 '+V;
    else r=list+'는 '+V;}
  }else if((m=s.match(FLOOR))){
   r='$'+(m[1]||m[3])+'\\div '+(m[2]||m[4])+'$의 몫'+(m[5]===undefined?'':'인 $'+m[5]+'$');
  }else if(CEIL.test(s))r='$a_n$은 $n$이 짝수이면 $n$, 홀수이면 $n+1$';
  if(r===null)r='$'+s.replace(ANY,(x,f,args)=>'('+args+'\\text{의 '+word(f)+'})').replace(/==/g,'=')+'$';
  o+=r+after;
 }
 return o;
}
if(typeof module!=='undefined')module.exports=bookText;
