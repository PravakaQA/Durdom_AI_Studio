// Карта движения: 12 бит на ось, шаг четверть пикселя
function readFlow(d){const n=d.length/4,o=new Float32Array(n*2);for(let i=0,j=0;i<d.length;i+=4,j+=2){const l=d[i+2];o[j]=((d[i]<<4|l>>4)-2048)/4;o[j+1]=((d[i+1]<<4|l&15)-2048)/4}return o}
