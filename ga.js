const GA_ID=''; // paste your GA4 Measurement ID (G-XXXXXXXXXX)
if(GA_ID){const s=document.createElement('script');s.async=true;s.src='https://www.googletagmanager.com/gtag/js?id='+GA_ID;document.head.append(s);
window.dataLayer=window.dataLayer||[];window.gtag=function(){dataLayer.push(arguments)};gtag('js',new Date());gtag('config',GA_ID);
document.addEventListener('click',e=>{const a=e.target.closest('a');if(!a)return;const h=a.href;
const p=h.includes('shopee')?'shopee':h.includes('i1700881790')?'redmart':h.includes('lazada')?'lazada':h.includes('amazon')?'amazon':'';
if(p)gtag('event','purchase_click',{platform:p,page:location.pathname});else if(h.includes('wa.me'))gtag('event','whatsapp_click');else if(h.startsWith('mailto:'))gtag('event','email_click')})}
