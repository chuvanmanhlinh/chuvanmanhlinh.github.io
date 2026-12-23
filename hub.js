/* Preserve inbound links to the previous VNxLinh/VLR homepage. The portfolio itself needs no JS. */
(() => {
 const previous = new Set(["scrollProgressBar","radianiteCanvas","navLogo","hero","heroGlitchTitle","heroDesc","channels","shop-affiliate","ai-packs","highlights","schedule","settings","chCode","crosshairCanvas","aimTargetBox","killFeed","aimScoreBoard","aimScoreVal","aimAccVal","btnAimTrainer","chCode2","cypherDisplay","achievements","contact","contactMail","faq","terraradia-hub","episodes","terraradia","battlefield","lineGrad1","lineGrad2","glowFilter","mapInfoPanel","mipTag","mipTitle","mipDesc","mipAgent","mipStatus","mipThreat","bts-pipeline","termBody","rocketBtn","overloadModal","toast"]);
 function restore(){const id=location.hash.slice(1);if(previous.has(id))location.replace('archive-vlr.html#'+id);}
 restore();addEventListener('hashchange',restore);
})();
