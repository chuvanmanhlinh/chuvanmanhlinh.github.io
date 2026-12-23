/* Preserve inbound links to the previous VNxLinh/VLR homepage. The portfolio itself needs no JS. */
(() => {
 const previous = new Set(['hero','channels','shop-affiliate','ai-packs','highlights','schedule','settings','achievements','contact','faq','episodes','terraradia','terraradia-hub','battlefield','bts-pipeline']);
 function restore(){const id=location.hash.slice(1);if(previous.has(id))location.replace('archive-vlr.html#'+id);}
 restore();addEventListener('hashchange',restore);
})();
