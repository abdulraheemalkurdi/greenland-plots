// Position of the sun over Naour (31.8557 N, 35.8427 E) for any date and clock time (Amman, UTC+3 all year).
const R=Math.PI/180,LAT=31.8557,LNG=35.8427;
export function sunAt(y,m,d,h){
  const jd=Date.UTC(y,m-1,d)/864e5+2440587.5+(h-3)/24,T=(jd-2451545)/36525,L0=(280.46646+T*(36000.76983+.0003032*T))%360,M=(357.52911+T*(35999.05029-.0001537*T))*R,e=.016708634-T*(.000042037+.0000001267*T);
  const C=Math.sin(M)*(1.914602-T*(.004817+.000014*T))+Math.sin(2*M)*(.019993-.000101*T)+Math.sin(3*M)*.000289,om=(125.04-1934.136*T)*R,lam=(L0+C-.00569-.00478*Math.sin(om))*R;
  const eps=(23+(26+(21.448-T*(46.815+T*(.00059-T*.001813)))/60)/60+.00256*Math.cos(om))*R,dec=Math.asin(Math.sin(eps)*Math.sin(lam)),y2=Math.tan(eps/2)**2,l=L0*R;
  const eot=4/R*(y2*Math.sin(2*l)-2*e*Math.sin(M)+4*e*y2*Math.sin(M)*Math.cos(2*l)-.5*y2*y2*Math.sin(4*l)-1.25*e*e*Math.sin(2*M));
  const ha=((((h*60+eot+4*LNG-180)%1440+1440)%1440)/4-180)*R,la=LAT*R,alt=Math.asin(Math.sin(la)*Math.sin(dec)+Math.cos(la)*Math.cos(dec)*Math.cos(ha));
  const az=(Math.atan2(-Math.sin(ha)*Math.cos(dec),(Math.sin(dec)-Math.sin(alt)*Math.sin(la))/Math.cos(la))/R+360)%360;
  return {az,alt:alt/R};
}
export function riseSet(y,m,d,a=-.833){
  const f=(lo,hi)=>{const s=sunAt(y,m,d,hi).alt>a;for(let i=0;i<30;i++){const q=(lo+hi)/2;if((sunAt(y,m,d,q).alt>a)===s)hi=q;else lo=q}return (lo+hi)/2};
  return [f(2,12.5),f(12.5,23)];
}
// compass azimuth/altitude -> direction in the model (x = plan right, z = plan down; plan is turned 34.4 degrees)
export function dir(az,alt,o=[0,0,0]){const c=Math.cos(alt*R);o[0]=c*Math.cos((az-124.4)*R);o[1]=Math.sin(alt*R);o[2]=c*Math.cos((az-214.4)*R);return o}
export const azOf=(x,z)=>{const e=x*Math.sin(124.4*R)+z*Math.sin(214.4*R),n=x*Math.cos(124.4*R)+z*Math.cos(214.4*R);return (Math.atan2(e,n)/R+360)%360};
export const ammanNow=()=>{const t=new Date(Date.now()+3*36e5);return {y:t.getUTCFullYear(),m:t.getUTCMonth()+1,d:t.getUTCDate(),h:t.getUTCHours()+t.getUTCMinutes()/60}};
