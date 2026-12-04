/* Real Neo Wheels catalogue data for Hyundai Creta (from neowheels.com/car/hyundai-creta) */
window.NEO = (() => {
  const SITE = "https://www.neowheels.com/";
  const IMG = SITE + "images/Upload/product/";
  const raw = [
    ["16x6.5 Pulse 5x114.3 BM","pulse/16x6-5-pulse-5x114-3-bm","16x7_Pulse_5x114_BM_99568.jpg",10660,11660],
    ["16x7 Sport 5x114.3 BM","sport/16x7-sport-5x114-3-bm","sport_58914.jpg",10660,11660],
    ["17x8 Techno 5x114.3 BM","techno/17x8-techno-5x114-3-bm","17x8_Techno_5x114_BM_(1)_72385.jpg",12060,13060],
    ["17x8 Techno 5x114.3 SM","techno/17x8-techno-5x114-3-sm","17x8_Techno_5x114_SM(1)_59531.jpg",12060,13060],
    ["16x7 Techno 5x114.3 SM","techno/16x7-techno-5x114-3-sm","16x7_Techno_5x114_SM_59224.jpg",10660,11660],
    ["18x8.5 Techno 5x114.3 SM","techno/18x8-5-techno-5x114-3-sm","18x8_75730.5%20Techno%205x114%20SM",14695,15695],
    ["18x8.5 Techno 5x114.3 BM","techno/18x8-5-techno-5x114-3-bm","Techno_bm_80385.jpg",14695,15695],
    ["18x8.5 Slice 5x114.3 BM","slice/18x8-5-slice-5x114-3-bm","slice_bm_website_8290.jpg",14695,15695],
    ["20x9 Slice 5x114.3 BM","slice/20x9-slice-5x114-3-bm","slice_bm_website_5088.jpg",19555,20555],
    ["20x9 Techno 5x114.3 BM","techno/20x9-techno-5x114-3-bm","Techno_bm_80736.jpg",19555,20555],
    ["16x7 Techno 5x114.3 BM","techno/16x7-techno-5x114-3-bm","16''_Techno_5x114_BM_-1_48442.jpg",10660,11660],
    ["18x8.5 Slice 5x114.3 SM","slice/18x8-5-slice-5x114-3-sm","18''Slice_5x114_6955.3SM%20B",14695,15695],
    ["17x8 Exotic 5x114.3 SM","exotic/17x8-exotic-5x114-3-sm","17X8-EXOTIC_-5X114-SM_(4)_30479.jpg",12060,13060],
    ["17x8 Exotic 5x114.3 BM","exotic/17x8-exotic-5x114-3-bm","17x8_EXOTIC_BM_49020.jpg",12060,13060],
    ["16x7 Sport 5x114.3 BMUCR","sport/16x7-sport-5x114-3-bmucr","IMG_6116-(1)_25956.jpg",10980,11980],
    ["16x7 Exotic 5x114.3 SM","exotic/16x7-exotic-5x114-3-sm","Exotic_sm_11_79706.jpg",10660,11660],
    ["16x7 Radar 5x114.3 BM","radar/16x7-radar-5x114-3-bm","16''RAdar_5x114_12840.3%20BMUC%20B",10660,11660],
    ["16x7 Radar 5x114.3 SM","radar/16x7-radar-5x114-3-sm","16''RAdar_5x114_29055.3%20SMUC%20B",10660,11660],
    ["16x7 Exotic 5x114.3 BM","exotic/16x7-exotic-5x114-3-bm","EXOTIC_BM_5_Holes_92930.jpg",10660,11660],
    ["17x8 Slice 5x114.3 BM","slice/17x8-slice-5x114-3-bm","17_Slice_5x114_BM-1_(2)_24621.jpg",12060,13060],
    ["17x8 Slice 5x114.3 SM","slice/17x8-slice-5x114-3-sm","17_Slice_5x114_SM_2_(1)_65831.jpg",12060,13060],
    ["18x9 Exotic 5x114.3 BM","exotic/18x9-exotic-5x114-3-bm","18_Exotic_BM_-_1_60201.jpg",14915,15915],
    ["17x8 Snake 5x114.3 BM","snake/17x8-snake-5x114-3-bm","17_inch_Curve_5x114_-BM-2_66076.jpg",12060,13060],
    ["17x8 Snake 5x114.3 GB","snake/17x8-snake-5x114-3-gb","17_inch_Curve_5x114_-Glossy__Black_-15_70842.jpg",12060,13060],
    ["17x8 Surya 5x114.3 BM","surya/17x8-surya-5x114-3-bm","17_Mirror_5X114-BM_-4_32220.jpg",12280,13280],
    ["17x8 Surya 5x114.3 SM","surya/17x8-surya-5x114-3-sm","17_Mirror_5X114-SM_-4-white_89249.jpg",12280,13280],
    ["16x6.5 Surya 5x114.3 BM","surya/16x6-5-surya-5x114-3-bm","16_inch_surya_23471.jpg",10890,11890],
    ["16x6.5 Fire 5x114.3 CB+M","fire/16x6-5-fire-5x114-3-cb-m","16_Fire_5x114_Candy_BM_78017.jpg",10935,11935],
    ["17x7 Hydra 5x114.3 BM","hydra/17x7-hydra-5x114-3-bm","17-Hydra-5x114-BM---12_98996.jpg",12290,13290],
    ["17x7 Hydra 5x114.3 CB+M","hydra/17x7-hydra-5x114-3-cb-m","17-Hydra-5x114-Candy-BM---10_53573.jpg",12290,13290],
    ["18x8.5 Surya 5x114.3 BM","surya/18x8-5-surya-5x114-3-bm","18-Surya-5x114-BM---13-(1)_26695.jpg",14915,15915],
    ["18x8.5 Surya 5x114.3 SM","surya/18x8-5-surya-5x114-3-sm","18-Surya-5x114-SM---12-(1)_40698.jpg",14915,15915],
    ["17x7.5 Poison 5x114.3 BM","poison/17x7-5-poison-5x114-3-bm","WhatsApp_Image_2024-04-27_at_12_82643.03",12280,13280],
    ["17x7.5 Poison 5x114.3 SM","poison/17x7-5-poison-5x114-3-sm","17x7_72995.5-Poison-5x114-SM--7",12280,13280],
    ["17x7.5 Poison 5x114.3 CB+M","poison/17x7-5-poison-5x114-3-cb-m","WhatsApp_Image_2024-04-27_at_12_25627.03",12585,13585],
    ["17x7.5 Chocolate 5x114.3 BM","chocolate/17x7-5-chocolate-5x114-3-bm","chocolate-BM-5x114_44060.3",12280,13280],
    ["17x7.5 Chocolate 5x114.3 CB+M","chocolate/17x7-5-chocolate-5x114-3-cb-m","Chocolate-Milling-wt-bg_18823.jpg",12585,13585],
    ["17x7.5 Chocolate 5x114.3 Black Milled","chocolate/17x7-5-chocolate-5x114-3-black-milled","mill_71892.jpg",13155,14155],
    ["20x9 Snake 5x114.3 BM","snake/20x9-snake-5x114-3-bm","snake-20-launch_wb_76137.jpg",19555,20555],
    ["16x6.5 Poison 5x114.3 CB+M","poison/16x6-5-poison-5x114-3-cb-m","Poison_CBM_59234.03",11160,12160],
    ["18x8.5 Slice 5x114.3 MB","slice/18x8-5-slice-5x114-3-mb","17x8_Slice_5x114_MB_-10_50056.jpg",14695,15695],
    ["16x6.5 Poison 5x114.3 BM","poison/16x6-5-poison-5x114-3-bm","16x6_69121.5-poison-5x114",10890,11890],
    ["20x9.5 Surya 5x114.3 BM","surya/20x9-5-surya-5x114-3-bm","surya-20-inch_8144.jpg",21515,22515],
    ["20x9.5 Surya 5x114.3 SM","surya/20x9-5-surya-5x114-3-sm","20-inch-surya-SM_67820.jpg",21515,22515],
    ["16x7 Techno 5x114.3 Black Milled (Box Type)","techno/16x7-techno-5x114-3-black-milled-box-type","Techno-Milled-5_40387.jpg",11615,12615],
    ["18x7.5 Hydra 5x114.3 BM","hydra/18x7-5-hydra-5x114-3-bm","18-Hydra-5x114-BM---12_98996_78325.jpg",14915,15915],
    ["16x6.5 Crystal 5x114.3 BM","crystal/16x6-5-crystal-5x114-3-bm","Crystal-bm_5_84890.jpg",10890,11890],
    ["16x6.5 Crystal 5x114.3 CB+M","crystal/16x6-5-crystal-5x114-3-cb-m","16X6_21742.5-Crystal-5X114-CBM-4",11160,12160],
    ["16x7 Slice 5x114.3 Black Milled","slice/16x7-slice-5x114-3-black-milled","slice-blk-milled-5x100_29183.jpg",11385,12385],
    ["16x7 Slice 5x114.3 BM","slice/16x7-slice-5x114-3-bm","Slice-bm_35574.jpg",10660,11660],
    ["16x7 Slice 5x114.3 CB+M","slice/16x7-slice-5x114-3-cb-m","slice-cbm-5x100_93717.jpg",10935,11935],
    ["16x7 Slice 5x114.3 SM","slice/16x7-slice-5x114-3-sm","slice_(1)_7588.jpg",10660,11660],
    ["20x9.5 Oscar 5x114.3 CB+M","oscar/20x9-5-oscar-5x114-3-cb-m","Oscar---Candy-Black-Machined_8474.jpg",21515,22515],
    ["20x9.5 Oscar 5x114.3 HBM","oscar/20x9-5-oscar-5x114-3-hbm","Oscar---hyper_black-Machined_6982.jpg",21515,22515],
    ["20x9.5 Oscar 5x114.3 SM","oscar/20x9-5-oscar-5x114-3-sm","Oscar---SM_55023.jpg",21515,22515],
    ["17x8 Exotic 5x114.3 Black Milled","exotic/17x8-exotic-5x114-3-black-milled","WhatsApp_Image_2025-01-17_at_7_41404.41",12935,13935],
    ["18x9 Exotic 5x114.3 SM","exotic/18x9-exotic-5x114-3-sm","18_Exotic_SM_-_1_53493.jpg",14915,15915],
    ["16x7 Exotic 5x114.3 Black Milled","exotic/16x7-exotic-5x114-3-black-milled","Exotic_black_milled_16_80873.jpeg",11385,12385],
    ["16x6.5 Surya 5x114.3 Full Satin Black","surya/16x6-5-surya-5x114-3-full-satin-black","16surya5x114fullsatin_81050.webp",10890,11890],
    ["16x6.5 Surya 5x114.3 GB","surya/16x6-5-surya-5x114-3-gb","16surya5x114gb_44426.webp",10890,11890],
    ["16x6.5 Surya 5x114.3 SM","surya/16x6-5-surya-5x114-3-sm","Surya-3_38964.jpg",10890,11890],
    ["16x6.5 Chocolate 5x114.3 Black Milled","chocolate/16x6-5-chocolate-5x114-3-black-milled","Choc-black-milled_5x114_24325.3",11615,12615],
    ["16x6.5 Chocolate 5x114.3 BM","chocolate/16x6-5-chocolate-5x114-3-bm","Choc-BM-2_5x114_28621.3",10890,11890],
    ["16x6.5 Chocolate 5x114.3 CB+M","chocolate/16x6-5-chocolate-5x114-3-cb-m","Choc-CBM-2_5x114_78169.3",11160,12160],
    ["16x6.5 Chocolate 5x114.3 SM","chocolate/16x6-5-chocolate-5x114-3-sm","Choc-SM-2_5x114_20935.3",10890,11890],
    ["17x7 Oscar 5x114.3 BM","oscar/17x7-oscar-5x114-3-bm","17oscar5holebm_77853.webp",12290,13290],
    ["17x8 Slice 5x114.3 Black Milled","slice/17x8-slice-5x114-3-black-milled","slice--17_milling_28052.jpg",12935,13935],
    ["17x7 Crystal 5x114.3 BM","crystal/17x7-crystal-5x114-3-bm","WhatsApp_Image_2025-03-21_at_12_36447.27",12290,13290],
    ["17x7 Oscar 5x114.3 Black Milled","oscar/17x7-oscar-5x114-3-black-milled","17oscar5holemilled_56339.webp",12290,13290]
  ];
  const FIN = {
    "BM":["Black Machined","#1b1b1d","#d9d9d9"], "SM":["Silver Machined","#a9adb3","#eeeeee"], "CB+M":["Candy Black Machined","#3a0b0b","#d9d9d9"],
    "GB":["Gloss Black","#0d0d0e","#0d0d0e"], "MB":["Matt Black","#2a2a2a","#2a2a2a"], "HBM":["Hyper Black Machined","#3b3e44","#d9d9d9"],
    "BMUCR":["Black Machined, Red Undercut","#1b1b1d","#e2231a"], "Black Milled":["Black Milled","#141414","#6d6d6d"],
    "Black Milled (Box Type)":["Black Milled (Box Type)","#141414","#6d6d6d"], "Full Satin Black":["Full Satin Black","#222","#222"]
  };
  const BEST = ["Surya","Poison","Hydra","Crystal","Slice","Chocolate"];
  const NEW = ["Oscar","Hydra","Snake"];
  const products = raw.map(([name, path, img, price, mrp], i) => {
    const m = name.match(/^(\d+)x([\d.]+)\s+(.+?)\s+(5x114\.3)\s+(.+)$/);
    const design = m[3].charAt(0).toUpperCase() + m[3].slice(1).toLowerCase();
    const finish = m[5];
    const f = FIN[finish] || [finish, "#222", "#ccc"];
    return { id: path, name, design, dia: +m[1], width: +m[2], size: `${m[1]}x${m[2]}`, pcd: m[4], finish, finishName: f[0], sw: [f[1], f[2]],
      price, mrp, img: IMG + img, live: SITE + path, rank: i,
      badge: NEW.includes(design) && i % 3 === 0 ? "New" : BEST.includes(design) && i % 4 === 1 ? "Bestseller" : "" };
  });
  const inr = n => "₹" + n.toLocaleString("en-IN");
  const byId = id => products.find(p => p.id === id);
  const siblings = p => products.filter(q => q.design === p.design && q.dia === p.dia && q.width === p.width);
  const sizesOf = p => [...new Map(products.filter(q => q.design === p.design).map(q => [q.size, q])).values()].sort((a, b) => a.dia - b.dia);
  const fits = ["Hyundai Creta","Hyundai Venue","Kia Seltos","Kia Sonet","Mahindra Thar 2020","Mahindra XUV 700","Mahindra Thar Roxx","Maruti Suzuki Ertiga","Maruti Suzuki S-Cross","Maruti Suzuki Brezza","Maruti Suzuki XL6","Maruti Suzuki Grand Vitara","MG Hector","Toyota Urban Cruiser","Toyota Urban Cruiser Hyryder"];
  const makes = {"Hyundai":["Creta","Venue","i20","Verna","Alcazar"],"Kia":["Seltos","Sonet","Carens"],"Mahindra":["Thar 2020","Thar Roxx","XUV 700","Scorpio N"],"Maruti Suzuki":["Brezza","Grand Vitara","Ertiga","XL6","S-Cross"],"Tata":["Nexon","Harrier","Safari","Punch"],"Toyota":["Urban Cruiser Hyryder","Innova","Fortuner"],"Honda":["City","Elevate","Amaze"],"MG":["Hector","Astor"],"Skoda":["Kushaq","Slavia"],"Volkswagen":["Taigun","Virtus"],"Renault":["Kiger","Triber"],"Nissan":["Magnite"],"Ford":["EcoSport","Endeavour"],"Force":["Gurkha"],"Datsun":["Redi-GO"]};
  return { SITE, products, inr, byId, siblings, sizesOf, fits, makes, FIN, WA: "918169667056" };
})();
