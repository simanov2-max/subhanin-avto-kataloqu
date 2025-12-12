const markalar={
    "BMW":["M3(e30)","M3(E36)","M3(E46)","M3(E92)","M3(F80)","M3(G80)","M4(F82)","M4(G82)","M5(E28)","M5(E34)","M5(E39)","M5(E60)","M5(F10)","M5(F90)","M5(G90)"],
    "Mercedes": ["E500(W124)","E55 AMG(W210)","E55 AMG(W211)","E63 AMG(W211)","E63 AMG(W212)","E63 AMG(W213)","C43 AMG(W202)","C55 AMG(W202)","C32 AMG (W203)","C63 AMG(W204)","C63 AMG (W205)","G63 AMG","CLS 63 AMG (C218)"],
    "Audi":["RS6","RS7","R8","A6","Q5","Q7","S8"],
    "Porsche":["911(997)","911 GT3 RS(992)","911 GT3 RS(997)","Taycan","Taycan Turbo GT"]
};
const cars=[
    {
        marka:"BMW",
        model:"M3(e30)",
        img:"https://www.bmw-m.com/content/dam/bmw/marketBMW_M/www_bmw-m_com/topics/magazine-article-pool/2018/bmw-m3-e30/bmw-m3-e30-article-image-02.jpg",
        years:"1986–1991",
        engine:"2.3L Atmosfer I4 Benzin",
        hp:"192 HP",
        nm:"230 Nm",
        sped:"235 km/s",
        suretlenme:"6.7 saniyə",
        transmisya:"Manual ",
        oturucu:"Arxa"
    },
    {
        marka:"BMW",
        model:"M3(E36)",
        img:"https://m-flight-europe.com/wp-content/uploads/2022/11/06.jpg",
        years:"1992-1999",
        engine:"3.2L Atmosfer I6 Benzin",
        hp:"321 HP",
        nm:"350 Nm",
        sped:"250 km/s",
        suretlenme:"5.5 saniyə",
        transmisya:"Manual ",
        oturucu:"Arxa"
    },
    {
        marka:"BMW",
        model:"M3(E46)",
        img:"https://www.bmw-m.com/content/dam/bmw/marketBMW_M/www_bmw-m_com/topics/magazine-article-pool/2019/bmw-m3-csl/bmw-m3-csl-stage.jpg",
        years:"2000-2006",
        engine:"3.2L Atmosfer I6 Benzin",
        hp:"343 HP",
        nm:"365 Nm",
        sped:"250 km/s",
        suretlenme:"4.9 saniyə",
        transmisya:"Manual , Robot",
        oturucu:"Arxa"
    },
    {
        marka:"BMW",
        model:"M3(E92)",
        img:"https://www.bmw-m.com/content/dam/bmw/marketBMW_M/www_bmw-m_com/topics/magazine-article-pool/2020/m3-e90-portraet/bmw-generations-m3-e92-01-st-16x9.jpg",
        years:"2007-2013",
        engine:"4.0L Atmosfer V8 Benzin",
        hp:"420 HP",
        nm:"400 Nm",
        sped:"250 km/s",
        suretlenme:"4.7 saniyə",
        transmisya:"Manual , Robot",
        oturucu:"Arxa"
    },
    {
        marka:"BMW",
        model:"M3(F80)",
        img:"https://www.bmw-m.com/content/dam/bmw/marketBMW_M/www_bmw-m_com/topics/magazine-article-pool/2025/bmw-m3-cs-f80/bmw-m3-cs-f80-01-16x9-st-neu.jpg",
        years:"2014-2018",
        engine:"3.0L Twin-Turbo I6 Benzin",
        hp:"431 HP",
        nm:"550 Nm",
        sped:"250 km/s",
        suretlenme:"4.1 saniyə",
        transmisya:"Manual , DCT",
        oturucu:"Arxa"
    },
    {
        marka:"BMW",
        model:"M3(G80)",
        img:"https://www.auto-data.net/images/f107/BMW-M3-G80.jpg",
        years:"2021-",
        engine:"3.0L Twin-Turbo I6 Benzin",
        hp:"510 HP",
        nm:"600 Nm",
        sped:"250 km/s",
        suretlenme:"3.8 saniyə",
        transmisya:"Manual , Avtomatik",
        oturucu:"Arxa"
    },
    {
        marka:"BMW",
        model:"M4(F82)",
        img:"https://avatars.mds.yandex.net/get-verba/216201/2a000001609ceb0b66a62e96780e4bb7ca2f/456x342",
        years:"2014-2020",
        engine:"3.0L Twin-Turbo I6 Benzin",
        hp:"431 HP",
        nm:"550 Nm",
        sped:"250 km/s",
        suretlenme:"4.2 saniyə",
        transmisya:"Manual , DCT",
        oturucu:"Arxa"
    },
    {
        marka:"BMW",
        model:"M4(G82)",
        img:"https://images.pistonheads.com/nimg/44127/_DSF5709.jpg",
        years:"2021-",
        engine:"3.0L Twin-Turbo I6 Benzin",
        hp:"510 HP",
        nm:"600 Nm",
        sped:"250 km/s",
        suretlenme:"3.9 saniyə",
        transmisya:"Manual , Avtomatik",
        oturucu:"Arxa"
    },
    {
        marka:"BMW",
        model:"M5(E28)",
        img:"https://edgemarkets-transferred.s3-ap-southeast-1.amazonaws.com/batch_%20BMW%20M5%20%28E28%29_006.jpg?USV11LhUyioib.aeUHOCFQv4dXbXSjnZ",
        years:"1985–1988",
        engine:"3.5L Atmosfer I6 Benzin",
        hp:"286 HP",
        nm:"340 Nm",
        sped:"245 km/s",
        suretlenme:"6.5 saniyə",
        transmisya:"Manual",
        oturucu:"Arxa"
    },
    {
        marka:"BMW",
        model:"M5(E34)",
        img:"https://cdn.bmwblog.com/wp-content/uploads/2024/11/1993-bmw-m5-bring-a-trailer-00.jpg",
        years:"1988–1995",
        engine:"3.5L Atmosfer I6 Benzin",
        hp:"315 HP",
        nm:"340 Nm",
        sped:"250 km/s",
        suretlenme:"6.5 saniyə",
        transmisya:"Manual",
        oturucu:"Arxa"
    },
    {
        marka:"BMW",
        model:"M5(E39)",
        img:"https://www.topgear.com/sites/default/files/2025/01/DSC_5862-Edit.jpg",
        years:"1998–2003",
        engine:"4.9L Atmosfer v8 Benzin",
        hp:"400 HP",
        nm:"500 Nm",
        sped:"250 km/s",
        suretlenme:"5.3 saniyə",
        transmisya:"Manual",
        oturucu:"Arxa"
    },
    {
        marka:"BMW",
        model:"M5(E60)",
        img:"https://media.whichcar.com.au/uploads/2025/02/8a12e363-bmw_E60_m5_14-scaled.jpg",
        years:"2005–2010",
        engine:"5.0L Atmosfer v10 Benzin",
        hp:"507 HP",
        nm:"520 Nm",
        sped:"250 km/s",
        suretlenme:"4.7 saniyə",
        transmisya:"Manual , SMG",
        oturucu:"Arxa"
    },
    {
        marka:"BMW",
        model:"M5(F10)",
        img:"https://media.autoexpress.co.uk/image/private/s--X-WVjvBW--/f_auto,t_content-image-full-desktop@1/v1654100527/autoexpress/2022/06/BMW%20F10%20M5%2030%20Jahre%20Edition.jpg",
        years:"2011–2016",
        engine:"4.4L Twin-Turbo v8 Benzin",
        hp:"560 HP",
        nm:"680 Nm",
        sped:"250 km/s",
        suretlenme:"4.3 saniyə",
        transmisya:"7-pilləli M DCT",
        oturucu:"Arxa"
        
    },
    {
        marka:"BMW",
        model:"M5(F90)",
        img:"https://www.bmw-m.com/content/dam/bmw/marketBMW_M/www_bmw-m_com/topics/magazine-article-pool/2017/bmw-m5-f90/bmw-m5-f90-scale-text.jpg",
        years:"2017–2023",
        engine:"4.4L Twin-Turbo v8 Benzin",
        hp:"625HP",
        nm:"750 Nm",
        sped:"250 km/s",
        suretlenme:"3.3 saniyə",
        transmisya:"8-pilləli M Steptronic avtomatik",
        oturucu:"Tam"
        
    },
    {
        marka:"BMW",
        model:"M5(G90)",
        img:"https://images.pistonheads.com/nimg/48678/mceu_22994508621719328743812.jpg",
        years:"2025–",
        engine:"4.4L Twin-Turbo v8 Hybrid",
        hp:"717HP",
        nm:"1000 Nm",
        sped:"250 km/s",
        suretlenme:"3.5 saniyə",
        transmisya:"8-pilləli M Steptronic avtomatik",
        oturucu:"Tam"
        
    },
    {
        marka:"Mercedes",
        model:"E500(W124)",
        img:"https://www.sekizsilindir.com/wp-content/uploads/2016/11/mercedes-e500-w124.jpg",
        years:"1993–1995",
        engine:"5.0L Atmosfer v8 Benzin",
        hp:"326 HP",
        nm:"480 Nm",
        sped:"250 km/s",
        suretlenme:"6.0 saniyə",
        transmisya:"Avtomatic",
        oturucu:"Arxa"
    },
    {
        marka:"Mercedes",
        model:"E55 AMG(W210)",
        img:"https://www.carscoops.com/wp-content/uploads/2020/12/1999-Mercedes-E55-1.jpg",
        years:"1998–2002",
        engine:"5.4L Atmosfer v8 Benzin",
        hp:"354 HP",
        nm:"530 Nm",
        sped:"250 km/s",
        suretlenme:"5.4 saniyə",
        transmisya:"Avtomatic",
        oturucu:"Arxa"
    },
     {
        marka:"Mercedes",
        model:"E55 AMG(W211)",
        img:"https://sun9-28.userapi.com/s/v1/ig2/OvH5EEJwtr8k-rCbeCcXygFe11YD_rtBckgUKJ4eqRtVmaJfRH2jbPZVDFgq1PzCi8wntrZD7M05PoGy1gtbLPYm.jpg?quality=96&as=32x32,48x48,72x72,108x108,160x160,240x240,360x360,480x480,540x540,640x640,720x720,750x750&from=bu&cs=640x0",
        years:"2003–2006",
        engine:"5.4L Supercharged v8 Benzin",
        hp:"476 HP",
        nm:"700 Nm",
        sped:"250 km/s",
        suretlenme:"4,5 saniyə",
        transmisya:"Avtomatic",
        oturucu:"Arxa"
    },
     {
        marka:"Mercedes",
        model:"E63 AMG(W211)",
        img:"https://differentcarreview.com/wp-content/uploads/2019/02/56-%E2%80%93-web.jpg",
        years:"2006–2009",
        engine:"6.2L Atmosfer v8 Benzin",
        hp:"514 HP",
        nm:"630 Nm",
        sped:"250 km/s",
        suretlenme:"4.5 saniyə",
        transmisya:"Avtomatic",
        oturucu:"Arxa"
    },
    {
        marka:"Mercedes",
        model:"E63 AMG(W212)",
        img:"https://images.pistonheads.com/nimg/41938/1.jpg",
        years:"2010–2016",
        engine:"5.5 L V8 Twin-Turbo Benzin",
        hp:"525 HP",
        nm:"700 Nm",
        sped:"250 km/s",
        suretlenme:"4.3 saniyə",
        transmisya:"7-PILLELI Avtomatic",
        oturucu:"Arxa"
    },
    {
        marka:"Mercedes",
        model:"E63 AMG(W213)",
        img:"https://maxtondesign.com/hpeciai/daefd61038539a924608b7e6cd70e3df/pol_pl_Splitter-Przedni-V-3-Mercedes-Benz-E63-AMG-Estate-Sedan-S213-W213-14112_4.jpg",
        years:"2017–2023",
        engine:"4.0 L V8 Twin-Turbo Benzin",
        hp:"571 HP",
        nm:"750 Nm",
        sped:"250 km/s",
        suretlenme:"3.4 saniyə",
        transmisya:"AMG SPEEDSHIFT MCT 9-pilləli",
        oturucu:"Tam"
    },
    {
    marka:"Mercedes",
    model:"C43 AMG(W202)",
    img:"https://images.squarespace-cdn.com/content/v1/5caed8960cf57d49530e8c60/c291101f-0fd9-4e37-afab-ed5776bdcd15/art-mg-mercedesw202c43amg11.jpg",
    years:"1997–2000",
    engine:"4.3 L V8 Benzin",
    hp:"306 HP",
    nm:"410 Nm",
    sped:"250 km/s (elektron limitli)",
    suretlenme:"5.7 saniyə",
    transmisya:"5-pilləli avtomat",
    oturucu:"Arxa"
    },
    {
    marka:"Mercedes",
    model:"C55 AMG(W202)",
    img:"https://i.ytimg.com/vi/EvH9DlWzo0s/hq720.jpg?sqp=-oaymwEhCK4FEIIDSFryq4qpAxMIARUAAAAAGAElAADIQj0AgKJD&rs=AOn4CLBcWE25-UsfLlXU2tf1h7mhs3WdNA",
    years:"1998–1999 (Çox limitli istehsal)",
    engine:"5.4 L V8 Benzin",
    hp:"347 HP",
    nm:"510 Nm",
    sped:"250 km/s",
    suretlenme:"5.4 saniyə",
    transmisya:"5-pilləli avtomat (722.6)",
    oturucu:"Arxa"
    },
    {
    marka:"Mercedes",
    model:"C32 AMG (W203)",
    img:"https://carsales.pxcrush.net/car/spec/merc0095.jpg?pxc_method=GravityFill&width=480&height=320&watermark=1260128814",
    years:"2001–2004",
    engine:"3.2 L V6 Kompressor",
    hp:"354 HP",
    nm:"450 Nm",
    sped:"250 km/s",
    suretlenme:"5.2 saniyə",
    transmisya:"5-pilləli avtomat",
    oturucu:"Arxa"
    },
    {
    marka:"Mercedes",
    model:"C63 AMG(W204)",
    img:"https://s1.cdn.autoevolution.com/images/gallery/MERCEDESBENZC63AMG-W204--4352_11.jpg",
    years:"2008–2015",
    engine:"6.2 L V8 (M156)",
    hp:"457–507 HP",
    nm:"600 Nm",
    sped:"250 km/s",
    suretlenme:"4.4 saniyə",
    transmisya:"7-pilləli AMG SPEEDSHIFT MCT",
    oturucu:"Arxa"
    },
    {
    marka:"Mercedes",
    model:"C63 AMG (W205)",
    img:"https://images.pistonheads.com/nimg/44152/Large-31733-Mercedes-AMGC63SCoup.jpg",
    years:"2015–2021",
    engine:"4.0 L V8 Twin-Turbo (M177)",
    hp:"470 HP",
    nm:"650 Nm",
    sped:"250 km/s",
    suretlenme:"3.9 saniyə",
    transmisya:"AMG SPEEDSHIFT MCT 9-pilləli",
    oturucu:"Arxa"
    },
    {
    marka:"Mercedes",
    model:"G63 AMG",
    img:"https://www.topgear.com/sites/default/files/images/cars-road-test/2024/11/414cc3622e16efdb898cee9b2808390c/1-Mercedes-AMG-G63-review-UK-2024.jpg?w=1280&h=720",
    years:"2018–",
    engine:"4.0 L V8 Twin-Turbo Benzin",
    hp:"585 HP",
    nm:"850 Nm",
    sped:"220 km/s",
    suretlenme:"4.5 saniyə",
    transmisya:"AMG SPEEDSHIFT TCT 9-pilləli",
    oturucu:"Tam (4MATIC)"
    },
    {
    marka: "Mercedes",
    model: "CLS 63 AMG (C218)",
    img: "https://upload.wikimedia.org/wikipedia/commons/f/f8/Mercedes-Benz_C218_CLS_63_AMG_white_%282%29.jpg",
    years: "2011-2018",
    engine: "5.5 L V8 Twin-Turbo Benzin",
    hp: "585 HP",
    nm: "800 Nm",
    sped: "250 km/s ",
    suretlenme: "4.0 saniyə",
    transmisya: "AMG SPEEDSHIFT MCT 7-pilləli",
    oturucu: "Tam və ya arxa "
    },
    {
    marka: "Audi",
    model: "RS6",
    img: "https://images.prismic.io/carwow/3c86165c-8cdb-4782-8023-3c94e4794be3_31964-A226360large.jpg?auto=format&cs=tinysrgb&fit=max&q=60",
    years: "2019–",
    engine: "4.0 L V8 Twin-Turbo Benzin",
    hp: "600 HP",
    nm: "800 Nm",
    sped: "250–305 km/s",
    suretlenme: "3.6 saniyə",
    transmisya: "8-pilləli Tiptronic",
    oturucu: "Quattro (Tam)"
    },
    {
    marka:"Audi",
    model:"RS7",
    img:"https://www.cnet.com/a/img/resize/b0fb1291f045209322a49379faa1ec7d99288b13/hub/2020/11/06/d7857572-5afe-48c3-9dfe-f91803d71768/2021-audi-rs7-008.jpg?auto=webp&width=768",
    years:"2013–2024",
    engine:"4.0 L V8 Twin-Turbo Benzin",
    hp:"560–630 HP",
    nm:"700–850 Nm",
    sped:"250–305 km/s",
    suretlenme:"3.4 saniyə",
    transmisya:"8-pilləli Tiptronic",
    oturucu:"quattro Tam"
    },
    {
    marka:"Audi",
    model:"R8",
    img:"https://images.pistonheads.com/nimg/46501/mceu_6169168411669210667502.jpg",
    years:"2006–2023",
    engine:"5.2 L V10 Atmosferik",
    hp:"620 HP",
    nm:"580 Nm",
    sped:"320+ km/s",
    suretlenme:"3.1 saniyə",
    transmisya:"7-pilləli S-Tronic",
    oturucu:"Quattro"
    },
    {
    marka:"Audi",
    model:"S8",
    img:"https://media.ed.edmunds-media.com/audi/s8/2022/oem/2022_audi_s8_sedan_base_fq_oem_1_600.jpg", 
    years:"2025-",
    engine:"4.0 L V8 Twin-Turbo Benzin",
    hp:"571 HP",
    nm:"800 Nm",
    sped:"250 km/s",
    suretlenme:"3.8 saniyə",
    transmisya:"8-pilləli Tiptronic",
    oturucu:"Quattro (tam)"
    },
    {
    marka: "Audi",
    model: "A6",
    img: "https://upload.wikimedia.org/wikipedia/commons/3/38/Audi_A6_Allroad_Quattro_C8_IMG_0070.jpg",
    years: "2018-",
    engine: "2.0 – 3.0 L Benzin / Dizel (variantdan asılı)",
    hp: "204–340 HP",
    nm: "320–500 Nm",
    sped: "250 km/s",
    suretlenme: "5.1–8.1 saniyə",
    transmisya: "7–pilləli S tronic / 8–pilləli Tiptronic",
    oturucu: "Ön və ya Quattro"
    },
    {
    marka: "Porsche",
    model: "911(997)",
    img: "https://i.gaw.to/vehicles/photos/01/91/019127_2010_porsche_911.jpg?640x400",
    years: "2004–2012",
    engine: "3.6 L və 3.8 L Boksör 6 silindr",
    hp: "325–620 HP (versiyadan asılı olaraq)",
    nm: "370–700 Nm",
    sped: "285–330 km/s",
    suretlenme: "3.5–5.0 saniyə (versiyadan asılı olaraq)",
    transmisya: "6-pilləli mexaniki / 5-pilləli Tiptronic S",
    oturucu: "Arxa və ya Tam (Carrera 4)"
    },
    {
    marka: "Porsche",
    model: "911 GT3 RS(992)",
    img: "https://www.ilusso.com/wp-content/uploads/bottompagepic-9.jpg",
    years: "2023–",
    engine: "4.0 L H6 Atmosferik Benzin",
    hp: "525 HP",
    nm: "465 Nm",
    sped: "296 km/s",
    suretlenme: "3.2 saniyə",
    transmisya: "7-pilləli PDK",
    oturucu: "Arxa"
    },
    {
    marka:"Porsche",
    model:"911 GT3 RS(997)",
    img:"https://images.pistonheads.com/nimg/47255/blobid0.jpg",
    years:"2006–2011",
    engine:"3.6 L və 4.0 L Boksser 6",
    hp:"415–500 HP",
    nm:"405–460 Nm",
    sped:"310 km/s",
    suretlenme:"3.8–4.0 saniyə",
    transmisya:"6-pilləli mexaniki",
    oturucu:"Arxa"
    },
    {
    marka: "Porsche",
    model: "Taycan",
    img: "https://ev-database.org/img/auto/Porsche_Taycan_Turbo_S/Porsche_Taycan_Turbo_S-01@2x.jpg",
    years: "2019–indiyə qədər",
    engine: "Tam elektrik",
    hp: "530 HP (versiyadan asılı)",
    nm: "640 Nm",
    sped: "250 km/s",
    suretlenme: "3.9 saniyə",
    transmisya: "2 pilləli",
    oturucu: "Tam"
    },
    {
    marka:"Porsche",
    model:"Taycan Turbo GT",
    img:"https://static.cargurus.com/images/forsale/2025/11/14/06/31/2025_porsche_taycan-pic-8768782500622786309-1024x768.jpeg",
    years:"2024–",
    engine:"Dual Electric Motors",
    hp:"1108 HP (Overboost)",
    nm:"1340 Nm",
    sped:"290 km/s",
    suretlenme:"2.2 saniyə",
    transmisya:"1-pilləli avtomatik",
    oturucu:"Tam (AWD)"
    },

];


const markaInput = document.getElementById("marka");
const modellerList = document.getElementById("modeller");
const modelInput = document.getElementById("model");
const result = document.getElementById("result1");


window.onload = () => {
    showAllCars();
};

function showAllCars() {
    result1.innerHTML = "";

    cars.forEach(car => {
         const card = document.createElement("div");
        card.className = "card2"; 
        card.innerHTML = `
            <img class="car-img2" src="${car.img}">
            
        `;
        card.addEventListener("click", () => {
            showCarDetails(car);
        });

        result.appendChild(card);
    });
}

function showCarDetails(car) {
    document.getElementById("marka").style.display = "none";
    document.getElementById("model").style.display = "none";
    document.getElementById("axtar").style.display = "none";
    document.getElementById("geri").style.display = "block";

    result.innerHTML = `
        <div class="card">
            <img class="car-img" src="${car.img}">
            <div class="cardd">
                <p><span class="label">Marka:</span> ${car.marka}</p>
                <p><span class="label">Model:</span> ${car.model}</p>
                <p><span class="label">İstehsal illəri:</span> ${car.years}</p>
                <p><span class="label">Mühərrik:</span> ${car.engine}</p>
                <p><span class="label">At gücü:</span> ${car.hp}</p>
                <p><span class="label">Tork:</span> ${car.nm}</p>
                <p><span class="label">Max sürət:</span> ${car.sped}</p>
                <p><span class="label">0-100 km/s:</span> ${car.suretlenme}</p>
                <p><span class="label">Transmisya:</span> ${car.transmisya}</p>
                <p><span class="label">Oturucu:</span> ${car.oturucu}</p>
            </div>
        </div>
    `;
}



markaInput.addEventListener("input", () => {
    const brend = markaInput.value;
    modellerList.innerHTML = "";

    if (markalar[brend]) {
        markalar[brend].forEach(m => {
            const option = document.createElement("option");
            option.value = m;
            modellerList.appendChild(option);
        });
    }
});

document.getElementById("axtar").addEventListener("click", () => {
    const marka = markaInput.value;
    const model = modelInput.value;

    const car = cars.find(c => c.marka === marka && c.model === model);
    document.getElementById("marka").style.display = "none";
    document.getElementById("model").style.display = "none";
    document.getElementById("axtar").style.display = "none";
    document.getElementById("geri").style.display="block";
   


    if (!car) {
        result.innerHTML = "<p class='p1' >Axtardığınız model tapılmadı</p>";
        return;
    }
    
    result.innerHTML =`
        <div class="card">
            <img class="car-img" src="${car.img}" alt="">
            <div class="cardd">
                <br>
            
            <p><span class="label">Marka: </span> ${car.marka}</p>
            <p><span class="label">Model:</span> ${car.model}</p>
            <p><span class="label">İstehsal illəri:</span> ${car.years}</p>
            <p><span class="label">Mühərrik:</span> ${car.engine}</p>
            <p><span class="label">At gücü: </span> ${car.hp}</p>
            <p><span class="label">Tork:</span> ${car.nm}</p>
            <p><span class="label">Max sürət: </span> ${car.sped}</p>
            <p><span class="label">0-100 km/s:</span> ${car.suretlenme}</p>
            <p><span class="label">Transmisya:</span> ${car.transmisya}</p>
            <p><span class="label">Oturucu:</span> ${car.oturucu}</p>
            </div>
            
            
        </div>
    
    `;
});