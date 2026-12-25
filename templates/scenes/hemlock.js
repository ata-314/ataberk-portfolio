// David's room uses a second perspective rig. Coordinates on the reference
// canvas are projected along sightlines onto progressively deeper planes.
// From the threshold the planes register as the original composition.
exhibition.hemlock = function ({texture, front, quad, brick}) {
  const painting=works[1], ref=1440*1.05/2.05;
  const px=(x,d)=>(x-792)*d/ref/150, py=(y,d)=>(477-y)*d/ref/150;
  function plane(image,x,y,w,h,d,light=1) {
    front(image,6,light,px(x+w/2,d),py(y+h,d),d/150,px(792+w,d),py(477-h,d));
  }
  function layer(box,d,path,light=1) {
    const [x,y,w,h]=box;
    const map=surface(w*2,h*2), c=map.getContext('2d');
    c.scale(2,2); c.translate(-x,-y);
    if(path) c.clip(new Path2D(path));
    c.drawImage(painting,0,0,1440,946);
    plane(texture(map),x,y,w,h,d,light);
  }
  // A flight of steps behind the inner arch. Light falls through two grilles.
  const back=surface(900,780), b=back.getContext('2d');

  b.translate(-190,-155); b.scale(1.9,1.9);
  b.drawImage(painting,0,0,1440,946);

  // Continue the dark wall past the distant figures, where the foreground
  // originally covered it. Leave the man's and woman's outlines intact.
  b.save();
  b.beginPath(); b.rect(337,327,225,175); b.clip();
  b.drawImage(painting,painting.naturalWidth*326/1440,painting.naturalHeight*304/946,
    painting.naturalWidth*67/1440,painting.naturalHeight*89/946,337,327,225,175);
  const fall=b.createLinearGradient(337,0,520,0);
  fall.addColorStop(0,'#140d0900'); fall.addColorStop(1,'#110b07c0');
  b.fillStyle=fall;b.fillRect(337,327,225,175);b.restore();
  for(const [x,y,r] of [[232,299,22],[383,299,29]]) {
    const glow=b.createRadialGradient(x,y,0,x,y,90);
    glow.addColorStop(0,'#ffce7d5e'); glow.addColorStop(1,'#ddac6500');
    b.fillStyle=glow; b.fillRect(x-90,y-90,180,180);
    b.beginPath(); b.arc(x,y,r,Math.PI,2*Math.PI); b.fillStyle='#d6b786'; b.fill();
    b.save(); b.clip(); b.fillStyle='#251c15';
    for(let i=-2;i<=2;i++) b.fillRect(x+i*11-1.3,y-r,2.6,r);
    b.fillRect(x-r,y-11,2*r,2.5); b.restore();
  }
  plane(texture(back),100,155/1.9,900/1.9,780/1.9,1430,1.38);
  const point=(x,y,d)=>[px(x,d),py(y,d),d/150];
  for(let i=0;i<6;i++) {
    const near=1180+i*40, far=near+40, y=532-i*10;
    quad(brick,6,1.14,point(187,y,near),point(466,y,near),point(187,y+12,near),point(466,y+12,near));
    quad(brick,6,1.76,point(187,y,far),point(466,y,far),point(187,y,near),point(466,y,near));
  }
  // Vault and threshold. The two jambs continue all the way to the steps.
  const stone=surface(960,672), c=stone.getContext('2d');
  for(let row=0;row<4;row++) {
    c.drawImage(painting,painting.naturalWidth*.387,4,painting.naturalWidth*.315,painting.naturalHeight*.18,0,row*168,960,168);
  }
  const masonry=texture(stone);
  for(const x of [104,490]) {
    const inner=x===104?193:445;
    quad(masonry,6,.55,point(x,99,967),point(inner,114,1430),point(x,626,967),point(inner,626,1430));
  }
  // Close the vault above the dolly path, including tall phone framing.
  quad(masonry,6,.43,point(89,106,966),point(510,106,966),point(180,143,1430),point(464,143,1430));
  quad(masonry,6,.74,point(80,530,1180),point(500,530,1180),point(80,641,965),point(500,641,965));
  const wall=surface(2160,1419), g=wall.getContext('2d');
  g.scale(1.5,1.5); g.drawImage(painting,0,0,1440,946);
  // Continue the painted masonry behind silhouettes exposed by the dolly.
  g.drawImage(stone,482,245,960,672);
  // A soft falloff at the wall joint keeps the cutout edge in shadow.
  const corner=g.createLinearGradient(475,0,737,0);
  corner.addColorStop(0,'#0c07048c'); corner.addColorStop(1,'#0c070400');
  g.fillStyle=corner; g.fillRect(480,245,257,670);
  g.drawImage(stone,0,0,960,144,520,103,924,144);
  g.drawImage(stone,310,510,385,260);
  g.drawImage(painting,painting.naturalWidth*.01,painting.naturalHeight*.43,painting.naturalWidth*.06,painting.naturalHeight*.17,0,653,510,140);
  g.drawImage(painting,0,painting.naturalHeight*.937,painting.naturalWidth,painting.naturalHeight*.063,0,798,1440,148);
  g.globalCompositeOperation='destination-out';
  g.fill(new Path2D('M94 653 V265 C94 29 490 21 490 265 L490 656 Z'));
  plane(texture(wall),0,0,1440,946,966);
  // The last visitor at the door and the tall smoking lamp.
  layer([390,299,132,191],857,'M399 427 Q419 389 457 391 Q457 362 483 359 L495 316 503 308 501 326 513 321 509 373 Q532 423 468 445 L461 482 431 465 415 429Z');
  // Behind Plato's shoulder the cloak recedes into the doorway.
  const cloak=surface(174,274), fabric=cloak.getContext('2d');
  fabric.clip(new Path2D('M55 7 Q18 51 25 78 Q7 130 12 182 L5 246 Q42 265 77 253 Q98 263 137 252 L165 259 Q156 149 126 84 L95 34Z'));
  fabric.drawImage(painting,painting.naturalWidth*25/1440,painting.naturalHeight*280/946,painting.naturalWidth*60/1440,painting.naturalHeight*202/946,0,0,174,274);
  const folds=fabric.createLinearGradient(0,10,14,214);
  folds.addColorStop(0,'#572c1bf8'); folds.addColorStop(.4,'#32190acc'); folds.addColorStop(1,'#100a0600');
  fabric.fillStyle=folds; fabric.fillRect(0,0,174,274);
  for(let i=0;i<7;i++) {
    fabric.fillStyle=i%2?'#9b593529':'#14080540';
    fabric.fill(new Path2D('M'+(56+11*i)+' 25 q-22 53 '+(i*3-19)+' 187 q15 -97 '+(25-3*i)+' -187'));
  }
  const shade=fabric.createLinearGradient(0,20,0,228);
  shade.addColorStop(0,'#10090700'); shade.addColorStop(1,'#100906ef');
  fabric.fillStyle=shade; fabric.fillRect(0,0,174,274);
  plane(texture(cloak),377,403,119,248,860,.9);
  layer([624,183,132,370],832,'M624 255 Q636 231 677 235L700 233 709 211 750 193 724 212 701 247 716 257 678 270 674 400 666 399 664 270Z');
  const stem=surface(18,240), pole=stem.getContext('2d');
  const bronze=pole.createLinearGradient(0,0,18,0);
  bronze.addColorStop(0,'#160e08'); bronze.addColorStop(.3,'#4e3a29');
  bronze.addColorStop(.5,'#21160f'); bronze.addColorStop(1,'#100b08');
  pole.fillStyle=bronze; pole.fillRect(0,0,18,240);
  plane(texture(stem),666,396,8,280,832);
  const bed=surface(380,170), linen=bed.getContext('2d');
  linen.drawImage(painting,painting.naturalWidth*.46,painting.naturalHeight*.599,painting.naturalWidth*.049,painting.naturalHeight*.09,0,0,380,170);
  linen.fillStyle='#38200db0'; linen.fillRect(0,0,380,170);
  plane(texture(bed),423,565,312,135,763,.92);
  // The linen, the bed and Socrates's hands stay together. Separate the
  // attendant so the rim of the cup moves past the fingertips on approach.
  layer([450,259,990,636],749,`M645 616 L648 589 646 557 657 534 716 543 771 535 792 512 867 506 890 486
    873 426 Q836 441 805 445L769 409 Q751 404 741 413 L722 422 Q717 421 729 411 L718 418 Q715 414 729 403 L719 406 Q719 402 730 395
    Q762 390 782 403L816 415 851 396 885 383 908 379 892 357 Q882 309 932 313
    Q950 320 946 339 L951 348 946 354 Q951 364 947 377 Q970 364 1009 375 Q1014 353 1011 326 L998 311 Q987 308 995 296 L1006 294 996 276 Q995 270 1001 274 L1017 295 Q1022 299 1027 320 Q1047 372 1038 397
    L1029 404 1003 410 1005 458 1049 437 1074 392 Q1065 342 1101 338 Q1133 302 1156 352 L1156 383 1191 391 1210 359 1228 333 1255 338 1288 385 1294 343 1327 320
    1330 314 1353 319 1379 351 1417 338 1404 282 1418 273 1439 304 1440 785
    1381 779 1323 832 1262 825 1254 893 1064 893 1014 858 1019 831 974 870 951 865 901 853 913 844 851 844 851 825 908 804
    942 785 945 714 714 725 660 749 606 746 628 733 647 716 Z`);
  layer([415,334,373,541],628,`M424 834 Q452 853 469 824L488 725 468 723 497 632 541 532
    535 511 Q510 522 508 472L514 429 532 403 545 398 525 383Q517 347 564 342
    Q589 345 601 382L641 398 657 399Q681 416 703 468L737 461 752 445 731 437
    730 423 781 422 779 433 763 443 771 452 764 478 745 479 713 499 692 496 677 478
    663 502 649 505 639 546 630 553 640 581 635 663 655 711 632 722 648 800 667 853
    Q668 875 644 858 L619 850 626 823 601 763 598 726 552 729 522 812 502 865
    Q480 875 442 858Z`);
  layer([73,421,451,414],666,`M81 787L137 767 207 662 223 645 261 636 273 616 312 599
    320 585 353 582 369 555 376 518 387 501 370 489 368 476 358 477
    Q345 437 387 429Q419 427 422 477Q458 477 485 535L514 580 484 586 469 607
    452 709 424 715 415 825 174 822Z`);

  // The eye and point of interest travel on separate curves. The camera
  // can circle a gesture as the foreground overtakes the masonry behind it.
  //   scroll   eye X   Y    Z     aim X   Y    Z    bank°   lens
  const path=[
    [.470,       0,   0,   0,        0,   0, 740,    0,   1.00],
    [.497,      43, -31, 123,       10,  25, 680,   -2.4,  .94],
    [.530,     -84,   7, 320,      -46,  48, 639,    4.2, 1.05],
    [.553,     -71,  65, 386,      -29,  57, 639,    1.4, 1.12],
    [.578,      36,  78, 362,        5,  60, 674,   -3.2, 1.04],
    [.610,      74,  87, 342,      139, 121, 749,   -4.6,  .96],
    [.639,     164, 128, 436,      164, 144, 749,    1.6, 1.075],
    [.661,     212, 174, 402,      135, 140, 749,    3.0, 1.04],
    [.686,     109, 124, 248,       -2,  87, 703,    4.4,  .92],
    [.715,    -233,  56, 271,     -318,  27, 667,   -3.7,  .98],
    [.744,    -417,  22, 371,     -381,  -1, 666,   -1.2, 1.07],
    [.765,    -453, -10, 367,     -425,   4, 731,    2.5, 1.02],
    [.793,    -525,  54, 492,     -818, 118,1370,    4.1,  .94],
    [.823,    -756, 108, 752,     -918, 138,1430,   -3.1,  .96],
    [.855,    -898, 141,1012,     -926, 166,1430,    -.8, 1.04],
    [.879,    -955, 185,1086,     -950, 169,1430,    1.2, 1.08],
    [.900,    -950, 218, 999,     -925, 228,1430,   -1.6,  .97],
    [.916,    -932, 234, 935,     -908, 244,1430,    0,    .96]
  ];
  // C1 Hermite interpolation with shared tangents across unevenly spaced
  // markers. Scrubbing backwards follows exactly the same camera move.
  const slopes=path.map((key,i)=>{
    const a=path[i-1], b=path[i+1];
    return key.map((_,j)=>a&&b?(b[j]-a[j])/(b[0]-a[0]):0);
  });
  return function camera(p,mobile,dx,dy,carry) {
    let i=0;
    while(i<path.length-2&&p>path[i+1][0]) i++;
    const a=path[i], b=path[i+1], span=b[0]-a[0];
    const t=clamp((p-a[0])/span), smooth=t*t*(3-2*t);
    const at=j=>mix(a[j],b[j],smooth)+span*t*(1-t)*((1-t)*slopes[i][j]-t*slopes[i+1][j]);
    const drift=ease(.47,.52,p)*(1-ease(.876,.915,p));
    const x=at(1)+(dx*32+carry*13)*drift;
    const y=at(2)+(dy*21+carry*6)*drift;
    const z=at(3)+carry*9*drift;
    const vx=at(4)-x-dx*12*drift, vy=at(5)-y-dy*8*drift, vz=at(6)-z;
    return {
      x:x/150, y:y/150, z:z/150,
      focus:at(6)/150,
      yaw:Math.atan2(vx,vz), pitch:Math.atan2(vy,Math.hypot(vx,vz)),
      bank:at(7)*(Math.PI/180)*(1-.45*mobile),
      focal:mix(1.05,1.30*ref/1440,mobile)*at(8),
      lift:mobile*.14
    };
  };
};
