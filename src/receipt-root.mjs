import {createMPT} from '@ethereumjs/mpt';
import {RLP} from '@ethereumjs/rlp';
const HEX=/^0x(?:[0-9a-fA-F]{2})+$/;
const MAX_BYTES=16*1024*1024;
export async function receiptRoot(receipts){
 if(!Array.isArray(receipts)||receipts.length>10000)throw new TypeError('Expected ordered receipt array');
 let total=0;for(const raw of receipts){if(typeof raw!=='string'||!HEX.test(raw))throw new TypeError('Expected nonempty receipt bytes');total+=(raw.length-2)/2;if(total>MAX_BYTES)throw new RangeError('Receipt byte limit exceeded');}
 const trie=await createMPT({useKeyHashing:false,useRootPersistence:false});
 for(let i=0;i<receipts.length;i++)await trie.put(RLP.encode(i),Buffer.from(receipts[i].slice(2),'hex'));
 return '0x'+Buffer.from(trie.root()).toString('hex');
}
export async function compareReceiptRoot(receipts,expectedRoot){
 if(typeof expectedRoot!=='string'||!/^0x[0-9a-fA-F]{64}$/.test(expectedRoot))throw new TypeError('Expected 32-byte root');
 const computedRoot=await receiptRoot(receipts);
 return {computedRoot,expectedRoot:expectedRoot.toLowerCase(),matches:computedRoot===expectedRoot.toLowerCase(),headerAuthenticated:false};
}
