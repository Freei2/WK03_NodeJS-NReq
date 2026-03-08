const NReq = require('./NReq.js'); 

NReq.request('GET','http','localhost',9818,'/');
NReq.request('GET', 'http', 'localhost', 9818, '/?message=hi')
NReq.request('POST','http','localhost', 9818,'/api/sayhi', { name: 'John' } )
NReq.request('GET','https','vercel-workshop-blush.vercel.app', 443,'/api/shop?item_id=10021' )