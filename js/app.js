let s=1;const total=9;function nextStep(){s=s%total+1;document.getElementById('status').textContent='Step '+s+' of '+total;window.scrollTo({top:s*180,behavior:'smooth'})}
