export function pipelineCycles(n:number){return {serial:3*n,pipeline:n+2,gain:3*n/(n+2)};}
export function stageAt(instruction:number,cycle:number,piped:boolean){const stage=cycle-(piped?instruction:instruction*3);return stage>=0&&stage<3?stage:-1;}
export const rates=[['Teclado',10,'10 B/s'],['Mouse ótico',100,'100 B/s'],['Porta paralela',125000,'125 KB/s'],['Fast Ethernet',11600000,'11,6 MB/s'],['USB 2.0',60000000,'60 MB/s'],['SATA 3 (HD)',600000000,'600 MB/s'],['PCI Express',32000000000,'32 GB/s']] as const;
