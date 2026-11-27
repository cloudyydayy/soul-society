
/**
 * =====================================================================
 * [ตั้งค่าภาพที่เตรียมมาเอง]
 * วางลิงก์ URL หรือพาธไฟล์ภาพ (เช่น "images/intro.png") ลงใน ""
 * หากเว้นว่างไว้ ("") ระบบจะซ่อนพื้นที่รูปภาพอัตโนมัติไม่ให้เกิดกรอบว่าง
 * =====================================================================
 */
const customImages = {
    // ฉากหลักของเรื่อง
    title: "image/COVER.png",          // ภาพหน้าเริ่มต้น
    prologue_1: "",     // ภาพฉาก "ก่อนออกเดินทาง"
    prologue_2: "",     // ภาพฉาก "วิธีเล่น"
    ch1_intro: "image/GREY.png",      // ภาพเปิด "บทที่ 1 ตื่นขึ้นในเมืองไร้สี"
    s1_1: "image/GG2.png",           // ฉาก 1.1 ตื่นขึ้นมา
    s1_2: "image/OBJECT.png",           // ฉาก 1.2 ของติดตัว
    s1_3: "image/ทางแยกห้าสาย.jpg",           // ฉาก 1.3 ทางแยกห้าสาย
    ch2_intro: "",      // ภาพเปิด "บทที่ 2 ปัญหาของชาวเมือง"
    s2_1: "image/SAPAN.jpg",           // ฉาก 2.1 สะพานที่พังครึ่งหนึ่ง
    s2_2: "image/CITY2.png",           // ฉาก 2.2 เด็กน้อยร้องไห้
    s2_3: "image/SHOP.png",           // ฉาก 2.3 ร้านเก่าแก่ที่ใกล้ปิด
    ch3_intro: "",      // ภาพเปิด "บทที่ 3 ย่านของเธอ"
    s3_1: "",           // คีย์เสริมฉาก 3.1 (เผื่อใช้งานเพิ่มเติม)
    s3_2: "",           // คีย์เสริมฉาก 3.2 (เผื่อใช้งานเพิ่มเติม)

    // ย่านทั้ง 5 ในบทที่ 3
    district_DGA: "image/dgaaa.png",   // ย่านศิลป์: ตรอกจินตนาการ
    district_DGD: "image/dgddd.png",   // ย่านดีไซน์: ถนนเอกลักษณ์
    district_IGD: "image/igddd.png",   // ย่านเกม: สนามแห่งการเล่น
    district_AFX: "image/afxxx.png",   // ย่านภาพยนตร์: กำแพงแห่งเรื่องราว
    district_DEN: "image/dennn.png",   // ย่านบันเทิง: เวทีแห่งตัวตน

    gate_test: "image/GATE.jpg",      // ด่านทดสอบหน้าประตูหินผา
    ch4_intro: "",      // ภาพเปิด "บทที่ 4 เพื่อนร่วมทาง"
    s4_1: "image/ลานน้ำพุ.png",           // ฉาก 4.1 เจอเพื่อนสี่คน
    s4_2: "image/กลางทางมี2แยก.png",           // ฉาก 4.2 เพื่อนเห็นไม่ตรงกัน
    ch5_intro: "",      // ภาพเปิด "บทที่ 5 คืนเทศกาล"
    s5_1: "",           // ฉาก 5.1 ขึ้นเวที
    s5_2: "",           // ฉาก 5.2 สีกลับมาแล้ว
    pass_card: "",      // ภาพหน้าบัตรผ่านนักเดินทาง (Pass to the Traveler)

    // ภาพผลลัพธ์หลักทั้ง 5 สาขา
    res_DGA: "image/dga.png",        // นักรังสรรค์จินตนาการ [DGA]
    res_DGD: "image/dgd.png",        // นักสร้างอัตลักษณ์แห่งธานี [DGD]
    res_IGD: "image/igd.png",        // นักสร้างเป้าหมายแห่งเกม [IGD]
    res_AFX: "image/afx.png",        // ผู้มอบชีวิตแด่ภาพ [AFX]
    res_DEN: "image/den.png",        // ผู้รวมใจให้เป็นหนึ่ง [DEN]

    // ภาพผลลัพธ์ผสม (Hybrid) ทั้ง 10 คู่สาขา
    res_DGD_DGA: "images/DGDDGA.png",    // นักออกแบบที่เล่าเรื่องด้วยภาพวาด (DGD + DGA)
    res_DGD_AFX: "images/DGDAFX.png",    // นักออกแบบที่ทำให้ภาพขยับ (DGD + AFX)
    res_DGD_IGD: "images/DGDIGD.png",    // นักออกแบบประสบการณ์ (DGD + IGD)
    res_DGD_DEN: "images/DGDDEN.png",    // นักออกแบบที่เล่าเรื่องเก่ง (DGD + DEN)
    res_DGA_AFX: "images/DGA-AFX.png",    // นักวาดที่ทำให้ภาพมีชีวิต (DGA + AFX)
    res_DGA_IGD: "images/DGA + IGD.png",    // นักวาดโลกของเกม (DGA + IGD)
    res_DGA_DEN: "images/DGA + DEN.png",    // ครีเอเตอร์สายวาด (DGA + DEN)
    res_AFX_IGD: "images/AFX + IGD.png",    // นักสร้างโลกเสมือนจริง (AFX + IGD)
    res_AFX_DEN: "images/AFX + DEN.png",    // นักเล่าเรื่องด้วยภาพยนตร์ (AFX + DEN)
    res_IGD_DEN: "images/IGD + DEN.png"     // นักสร้างสนามเล่นให้คนมารวมกัน (IGD + DEN)
};

/**
 * ข้อมูลหลักทั้ง 5 สาขาของ School of Digital Media (SDM)
 */
const TRACKS = {
    DGA: {
        code: "DGA",
        majorFull: "สาขา Digital Arts",
        roleTitle: "นักรังสรรค์จินตนาการ",
        desc: "ภาพวาดของเธอคือสีแรกที่ย้อมเมืองให้กลับมามีชีวิต ทุกคนเงยหน้ามองแล้วพูดตรงกันว่า \"นี่แหละโลกที่เราเคยฝันถึง\"",
        careers: [
            "Illustrator",
            "Concept Artist",
            "Character Designer",
            "Webtoon / Comic Artist",
            "Storyboard Artist",
            "Background Artist",
            "Art Toy Designer",
            "Sticker / LINE Creator",
            "Children's Book Illustrator",
            "Visual Development Artist"
        ]
    },
    DGD: {
        code: "DGD",
        majorFull: "สาขา Digital Graphic Design",
        roleTitle: "นักสร้างอัตลักษณ์แห่งธานี",
        desc: "ภาพลักษณ์ใหม่ที่เธอออกแบบทำให้ทั้งเมืองมีหน้าตาเป็นของตัวเอง ไม่มีใครสับสนอีกแล้วว่าที่นี่คือที่ไหน",
        careers: [
            "Graphic Designer",
            "Brand Identity Designer",
            "Art Director",
            "UI Designer",
            "Packaging Designer",
            "Editorial Designer",
            "Social Media Designer",
            "Motion Graphic Designer",
            "Poster / Key Visual Designer",
            "Creative Director"
        ]
    },
    IGD: {
        code: "IGD",
        majorFull: "สาขา Interactive and Game Design",
        roleTitle: "นักสร้างเป้าหมายแห่งเกม",
        desc: "ทั้งเมืองกลายเป็นสนามเล่นของเธอ ทุกคนหัวเราะ ตื่นเต้น และไม่มีใครอยากให้เกมจบ",
        careers: [
            "Game Designer",
            "Level Designer",
            "Game Artist",
            "UI/UX Designer for Games",
            "VR / AR Designer",
            "Game Producer",
            "Narrative Designer",
            "Technical Artist",
            "Playtest Designer",
            "Esports Content Producer"
        ]
    },
    AFX: {
        code: "AFX",
        majorFull: "สาขา Computer Animation and Visual Effects",
        roleTitle: "ผู้มอบชีวิตแด่ภาพ",
        desc: "ภาพเคลื่อนไหวของเธอทำให้ท้องฟ้าสว่างวาบ ไม่มีใครเชื่อว่าทั้งหมดนี้เป็นฝีมือคนคนเดียว",
        careers: [
            "3D Animator",
            "3D Modeler",
            "VFX Artist",
            "Compositor",
            "Rigging Artist",
            "Lighting Artist",
            "Texture Artist",
            "Motion Capture Artist",
            "Layout / Previs Artist",
            "Visual Effects Supervisor"
        ]
    },
    DEN: {
        code: "DEN",
        majorFull: "สาขา Digital Entertainment",
        roleTitle: "ผู้รวมใจให้เป็นหนึ่ง",
        desc: "เธอไม่ได้ขึ้นเวทีคนเดียว เธอทำให้ทั้งเมืองได้ขึ้นเวทีไปพร้อมกัน",
        careers: [
            "Content Creator",
            "Event / Show Producer",
            "Streaming Producer",
            "VTuber / Virtual Talent Producer",
            "Entertainment Marketer",
            "Social Media Manager",
            "Video Producer",
            "Community Manager",
            "Scriptwriter",
            "Brand Experience Designer"
        ]
    }
};

/**
 * ชื่อผลลัพธ์แบบผสม (Hybrid) เมื่ออันดับ 1 และ 2 ห่างกันไม่เกิน 1 คะแนน
 */
const HYBRID_TITLES = {
    "DGA+DGD": "นักออกแบบที่เล่าเรื่องด้วยภาพวาด",
    "AFX+DGD": "นักออกแบบที่ทำให้ภาพขยับ",
    "DGD+IGD": "นักออกแบบประสบการณ์",
    "DEN+DGD": "นักออกแบบที่เล่าเรื่องเก่ง",
    "AFX+DGA": "นักวาดที่ทำให้ภาพมีชีวิต",
    "DGA+IGD": "นักวาดโลกของเกม",
    "DEN+DGA": "ครีเอเตอร์สายวาด",
    "AFX+IGD": "นักสร้างโลกเสมือนจริง",
    "AFX+DEN": "นักเล่าเรื่องด้วยภาพยนตร์",
    "DEN+IGD": "นักสร้างสนามเล่นให้คนมารวมกัน"
};

/**
 * คำถามประจำย่านในบทที่ 3 (ไม่บวกคะแนน แต่ใช้อาชีพที่เลือกมาแสดงอันดับแรก)
 */
const DISTRICT_SCENES = {
    DGA: {
        id: "district_DGA",
        imageKey: "district_DGA",
        eyebrow: "บทที่ 3 • ย่านของเธอ",
        title: "ย่านศิลป์: ตรอกจินตนาการ",
        text: "ศิลปินสูงวัยคนหนึ่งยื่นขวดสีวิเศษให้ แล้วถามว่า \"เธออยากเป็นคนแบบไหนในเมืองนี้\"",
        options: [
            { text: "คนที่สร้างตัวละครให้ทั้งโลกจำได้ (Character Designer)", careers: ["Character Designer"] },
            { text: "คนที่วาดโลกและฉากหลังให้เรื่องเล่ามีชีวิต (Concept Artist / Background Artist)", careers: ["Concept Artist", "Background Artist"] },
            { text: "คนที่เล่าเรื่องด้วยภาพหลายช่อง (Webtoon / Comic / Storyboard Artist)", careers: ["Webtoon / Comic Artist", "Storyboard Artist"] },
            { text: "คนที่ทำให้ภาพวาดกลายเป็นสินค้าหรือของสะสม (Illustrator / Art Toy / Sticker Creator)", careers: ["Illustrator", "Art Toy Designer", "Sticker / LINE Creator"] }
        ]
    },
    DGD: {
        id: "district_DGD",
        imageKey: "district_DGD",
        eyebrow: "บทที่ 3 • ย่านของเธอ",
        title: "ย่านดีไซน์: ถนนเอกลักษณ์",
        text: "นักออกแบบคนหนึ่งยืนอยู่หน้าร้านที่ป้ายยังว่างเปล่า แล้วถามว่า \"ถ้าได้ฝากลายเซ็นไว้ที่ไหนสักแห่งในเมืองนี้ เธออยากให้เป็นที่ไหน\"",
        options: [
            { text: "ป้ายและโลโก้ที่ทุกคนเห็นทุกวัน (Brand Identity Designer)", careers: ["Brand Identity Designer"] },
            { text: "หน้าจอแอปและเว็บไซต์ของเมือง (UI Designer)", careers: ["UI Designer"] },
            { text: "กล่องและแพ็กเกจที่ใคร ๆ ก็อยากเก็บไว้ (Packaging Designer)", careers: ["Packaging Designer"] },
            { text: "โปสเตอร์ใหญ่กลางเมืองที่คนเดินผ่านแล้วต้องหันมอง (Art Director / Key Visual Designer)", careers: ["Art Director", "Poster / Key Visual Designer"] }
        ]
    },
    IGD: {
        id: "district_IGD",
        imageKey: "district_IGD",
        eyebrow: "บทที่ 3 • ย่านของเธอ",
        title: "ย่านเกม: สนามแห่งการเล่น",
        text: "หัวหน้าสนามเกมเดินมาหา แล้วถามว่า \"เกมของเธอจะเริ่มจากอะไร\"",
        options: [
            { text: "คิดกติกาและระบบให้คนเล่นแล้วติดใจ (Game Designer / Level Designer)", careers: ["Game Designer", "Level Designer"] },
            { text: "ออกแบบฉากและตัวละครในเกม (Game Artist)", careers: ["Game Artist"] },
            { text: "สร้างโลกเสมือนที่เดินเข้าไปได้จริง (VR / AR Designer)", careers: ["VR / AR Designer"] },
            { text: "ดูแลทีมให้เกมไปถึงมือผู้เล่นได้ (Game Producer)", careers: ["Game Producer"] }
        ]
    },
    AFX: {
        id: "district_AFX",
        imageKey: "district_AFX",
        eyebrow: "บทที่ 3 • ย่านของเธอ",
        title: "ย่านภาพยนตร์: กำแพงแห่งเรื่องราว",
        text: "ผู้กำกับลึกลับคนหนึ่งยื่นสคริปต์มาให้ แล้วถามว่า \"เธออยากคุมฉากไหนของหนังเรื่องนี้\"",
        options: [
            { text: "ตัวละครที่ขยับเหมือนมีชีวิตจริง (3D Animator / Rigging Artist)", careers: ["3D Animator", "Rigging Artist"] },
            { text: "ของและตัวละครที่ปั้นขึ้นมาจากความว่างเปล่า (3D Modeler / Texture Artist)", careers: ["3D Modeler", "Texture Artist"] },
            { text: "ฉากระเบิด ไฟ น้ำ ควัน ที่ทำให้คนดูตกใจ (VFX Artist)", careers: ["VFX Artist"] },
            { text: "การรวมทุกชั้นภาพให้ดูเหมือนถ่ายจริงชิ้นเดียว (Compositor)", careers: ["Compositor"] }
        ]
    },
    DEN: {
        id: "district_DEN",
        imageKey: "district_DEN",
        eyebrow: "บทที่ 3 • ย่านของเธอ",
        title: "ย่านบันเทิง: เวทีแห่งตัวตน",
        text: "พิธีกรประจำเมืองยื่นไมค์มาให้ แล้วถามว่า \"บทบาทไหนทำให้เธอใจเต้นแรงที่สุด\"",
        options: [
            { text: "คนคิดรายการและคอนเทนต์ที่ทุกคนรอดูทุกสัปดาห์ (Content Creator / Scriptwriter)", careers: ["Content Creator", "Scriptwriter"] },
            { text: "คนจัดงานที่ทำให้คนนับพันได้ประสบการณ์เดียวกัน (Event / Show Producer)", careers: ["Event / Show Producer"] },
            { text: "คนเบื้องหลังตัวตนเสมือนและสตรีมเมอร์ (Virtual Talent / Streaming Producer)", careers: ["VTuber / Virtual Talent Producer", "Streaming Producer"] },
            { text: "คนที่ทำให้ชุมชนแฟนคลับเติบโต (Entertainment Marketer / Community Manager)", careers: ["Entertainment Marketer", "Community Manager"] }
        ]
    }
};

/**
 * ลำดับฉากทั้งหมด (Part 1: บทนำ - บทที่ 2, Part 2: ประตูหิน - บทที่ 5)
 */
const PART1_SLIDES = [
    {
        type: "story",
        id: "prologue_1",
        imageKey: "prologue_1",
        eyebrow: "Imagine City: คืนสุดท้ายก่อนสีจะหายไป",
        title: "ก่อนออกเดินทาง",
        body: "คืนนี้สีสันของ Imagine City กำลังจะหายไปทั้งเมือง และมีเธอเป็นคนเดียวที่ช่วยได้\nImagine City เคยเป็นเมืองที่เต็มไปด้วยภาพวาด ป้ายไฟ เสียงเพลง และเกมที่ใครก็เล่นได้ แต่ตอนนี้ทุกอย่างซีดเป็นสีเทา เหลือเวลาอีกแค่คืนเดียวก่อนที่สีจะหายไปตลอดกาล ถ้ามีใครขึ้นเวทีในเทศกาล Imagine Design Event แล้วทำให้คนทั้งเมืองกลับมายิ้มได้ สีทั้งหมดก็จะกลับมา\nเธอตื่นขึ้นกลางจัตุรัสโดยไม่รู้ว่ามาได้ยังไง ตรงหน้ายมทูตคอยนำทางอยู่ เขาบอกว่าจะนำทางให้ แต่ต้องให้เธอเป็นคนตัดสินใจเองทุกอย่าง"
    },
    {
        type: "story",
        id: "prologue_2",
        imageKey: "prologue_2",
        eyebrow: "กติกาการเดินทาง",
        title: "วิธีเล่น",
        body: "• ไม่มีคำตอบถูกหรือผิด เลือกข้อที่ใกล้ใจเธอที่สุดในตอนนี้\n• อย่าคิดนาน ข้อที่นึกถึงก่อนมักเป็นข้อที่ใช่\n• เรื่องจะเดินไปเรื่อย ๆ จนถึงคืนเทศกาลวันปล่อยผี แล้วเธอจะรู้ว่าตัวเองมีจิตวิญญาณแบบไหน"
    },
    {
        type: "story",
        id: "ch1_intro",
        imageKey: "ch1_intro",
        eyebrow: "บทที่ 1",
        title: "บทที่ 1 ตื่นขึ้นในเมืองไร้สี",
        body: "ทุกอย่างรอบตัวเธอเป็นสีเทา เธอเป็นเพียงดวงวิญญาณธรรมดาที่โหยหาความหมายของจิตวิญญาณ และยังมีอะไรให้ทำอีกเยอะ"
    },
    {
        type: "question",
        id: "s1_1",
        imageKey: "s1_1",
        eyebrow: "บทที่ 1 • ตื่นขึ้นในเมืองไร้สี",
        title: "ฉาก 1.1 ตื่นขึ้นมา",
        text: "บังเอิญมียมทูตเดินผ่านมา แล้วบอกว่า \"เหลือเวลาถึงคืนนี้เท่านั้นนะ ช่วยเมืองนี้ด้วย\" สิ่งแรกที่เธอทำคือ…",
        options: [
            { text: "หยิบชอล์กขึ้นมาแล้วลงสีบนกำแพง", track: "DGA" },
            { text: "เดินดูป้ายที่ตัวอักษรซีดจนอ่านไม่ออก แล้วลองจัดใหม่ให้อ่านง่ายขึ้น", track: "DGD" },
            { text: "ถามดวงไฟว่าเมืองนี้มีกติกาอะไร แล้วจะผ่านด่านไปได้ยังไง", track: "IGD" },
            { text: "ลองดันของรอบตัวเบา ๆ ว่าทำไมทุกอย่างถึงนิ่งสนิทแบบนี้", track: "AFX" },
            { text: "ตะโกนเรียกคนในเมืองให้มารวมกันที่จัตุรัส", track: "DEN" }
        ]
    },
    {
        type: "question",
        id: "s1_2",
        imageKey: "s1_2",
        interactiveType: "weapon_select",
        eyebrow: "บทที่ 1 • ตื่นขึ้นในเมืองไร้สี",
        title: "ฉาก 1.2 ของติดตัว (เลือกอาวุธคู่ใจ)",
        text: "ยมทูตบอกว่าพกไปได้แค่ชิ้นเดียว แตะสัมผัสอาวุธคู่ใจที่สะท้อนถึงเสียงภายในจิตวิญญาณของเธอ…",
        options: [
            { text: "สมุดสเก็ตช์ที่วาดได้ไม่มีวันหมดหน้า", weaponName: "ปากกาสไตลัสแห่งเส้นสาย", aura: "#f472b6", glow: "rgba(244,114,182,0.4)", track: "DGA" },
            { text: "ชุดสีกับตัวอักษรวิเศษที่ทำให้อะไรก็ดูเข้าที่เข้าทาง", weaponName: "พิมพ์เขียวสถาปนิกแสง", aura: "#38bdf8", glow: "rgba(56,189,248,0.4)", track: "DGD" },
            { text: "ตลับเกมเก่า ๆ ที่ยังไม่มีใครรู้วิธีเล่น", weaponName: "คอนโทรลเลอร์มิติเกม", aura: "#a855f7", glow: "rgba(168,85,247,0.4)", track: "IGD" },
            { text: "กล้องฟิล์มที่ถ่ายแล้วภาพเคลื่อนไหวได้", weaponName: "คริสตัลปลุกชีวิตภาพเคลื่อนไหว", aura: "#facc15", glow: "rgba(250,204,21,0.4)", track: "AFX" },
            { text: "ไมโครโฟนที่เสียงดังไปทั่วทั้งเมือง", weaponName: "แผ่นฟิล์มและไมค์เล่าเรื่อง", aura: "#fb7185", glow: "rgba(251,113,133,0.4)", track: "DEN" }
        ]
    },
    {
        type: "question",
        id: "s1_3",
        imageKey: "s1_3",
        eyebrow: "บทที่ 1 • ตื่นขึ้นในเมืองไร้สี",
        title: "ฉาก 1.3 ทางแยกห้าสาย",
        text: "ปลายจัตุรัสมีถนนห้าสาย แต่ละสายมีกลิ่นกับเสียงไม่เหมือนกัน(แต่เธอไม่มีทั้งจมูกและหูนะ by ยมทูตสุดหล่อ) เธอจะไปทางไหนก่อนดี",
        options: [
            { text: "สายที่ผนังทั้งสองข้างเต็มไปด้วยภาพวาด", track: "DGA" },
            { text: "สายที่เต็มไปด้วยป้ายร้านและโลโก้", track: "DGD" },
            { text: "สายที่มีเสียงเกมกับแสงไฟหลากสี", track: "IGD" },
            { text: "สายที่มีเสียงเครื่องฉายหนังกับควันเอฟเฟกต์", track: "AFX" },
            { text: "สายที่มีเสียงเพลงและผู้คนมายืนรวมกัน", track: "DEN" }
        ]
    },
    {
        type: "story",
        id: "ch2_intro",
        imageKey: "ch2_intro",
        eyebrow: "บทที่ 2",
        title: "บทที่ 2 ปัญหาของชาวเมือง",
        body: "ลอยไปได้ไม่ทันไร เธอก็เจอดวงวิญญาณที่ต้องการความช่วยเหลือทุกมุมถนน"
    },
    {
        type: "question",
        id: "s2_1",
        imageKey: "s2_1",
        eyebrow: "บทที่ 2 • ปัญหาของชาวเมือง",
        title: "ฉาก 2.1 สะพานที่พังครึ่งหนึ่ง",
        text: "สะพานข้ามแม่น้ำพังไปครึ่งทาง ฝั่งโน้นมีดวงวิญญาณรออยู่ เธอจะข้ามไปยังไง(อย่าบอกว่าลอยข้ามไปนะเว้ย by ยมทูตสุดหล่อ)",
        options: [
            { text: "วาดสะพานขึ้นมาใหม่ด้วยเส้นและสีในแบบของเธอ", track: "DGA" },
            { text: "ทำป้ายเตือนกับป้ายบอกทางอ้อม ให้ทุกคนเดินตามได้โดยไม่งง", track: "DGD" },
            { text: "ไขกลไกของสะพานให้กลับมาทำงานอีกครั้ง", track: "IGD" },
            { text: "ทำภาพสะพานที่ค่อย ๆ ประกอบตัวเองขึ้นมาให้ทุกคนเห็น", track: "AFX" },
            { text: "ชวนชาวเมืองมาช่วยกันซ่อม แล้วจัดเป็นงานฉลองเล็ก ๆ", track: "DEN" }
        ]
    },
    {
        type: "question",
        id: "s2_2",
        imageKey: "s2_2",
        eyebrow: "บทที่ 2 • ปัญหาของชาวเมือง",
        title: "ฉาก 2.2 เด็กน้อยร้องไห้",
        text: "ดวงวิญญาณเด็กคนหนึ่งนั่งร้องไห้อยู่ข้างทาง เธอบอกว่าตัวการ์ตูนที่รักที่สุดหายไปจากเมืองแล้ว เธอช่วยหนูน้อยยังไง",
        options: [
            { text: "วาดตัวการ์ตูนตัวนั้นขึ้นมาใหม่ให้", track: "DGA" },
            { text: "ทำสติกเกอร์ โปสเตอร์ และของที่ระลึกให้เธอเก็บไว้", track: "DGD" },
            { text: "สร้างเกมเล็ก ๆ ให้เธอได้เล่นกับตัวการ์ตูนตัวนั้น", track: "IGD" },
            { text: "ทำให้ตัวการ์ตูนมีชีวิตขึ้นมา เดินและพูดกับเธอได้", track: "AFX" },
            { text: "ชวนเด็ก ๆ คนอื่นมานั่งล้อมวงฟังเรื่องของตัวการ์ตูนตัวนั้น", track: "DEN" }
        ]
    },
    {
        type: "question",
        id: "s2_3",
        imageKey: "s2_3",
        eyebrow: "บทที่ 2 • ปัญหาของชาวเมือง",
        title: "ฉาก 2.3 ร้านเก่าแก่ที่ใกล้ปิด",
        text: "ดวงวิญญาณเจ้าของร้านเก่าแก่เล่าว่าไม่มีใครรู้จักร้านเขาแล้ว(ร้านลุงมี GTA6 มั้ย by ยมทูตสุดหล่อ) เธอตอบเขาว่า…",
        options: [
            { text: "\"หนูจะวาดภาพให้ร้านนี้มีเอกลักษณ์ไม่เหมือนใคร\"", track: "DGA" },
            { text: "\"หนูจะทำแบรนด์ใหม่ให้ ตั้งแต่โลโก้ไปจนถึงป้ายหน้าร้าน\"", track: "DGD" },
            { text: "\"หนูจะทำให้การเดินเข้าร้านเป็นเหมือนเล่นเกมสนุก ๆ\"", track: "IGD" },
            { text: "\"หนูจะทำคลิปแนะนำร้านที่ดูแล้วขนลุก\"", track: "AFX" },
            { text: "\"หนูจะจัดงานแล้วช่วยโปรโมต ให้คนแห่กันมา\"", track: "DEN" }
        ],
        triggersBranch: true
    }
];

const PART2_SLIDES = [
    {
        type: "question",
        id: "gate_test",
        imageKey: "gate_test",
        eyebrow: "บททดสอบสำคัญ",
        title: "ด่านทดสอบหน้าประตูหินผา",
        text: "ไม่ว่าเธอจะลอยมาจากย่านไหน ทุกคนต้องเจอประตูหินบานใหญ่ก่อนไปต่อ ประตูถามว่า (แม้แต่ประตูก็ยังพูดได้หรอเนี่ย by ยมทูตสุดหล่อ) \"เจ้าพร้อมฝึกอะไรทุกวัน\"",
        options: [
            { text: "วาดรูปและสังเกตโลกรอบตัวให้ละเอียดขึ้น", track: "DGA" },
            { text: "จัดองค์ประกอบ สี และตัวอักษรให้ลงตัว", track: "DGD" },
            { text: "คิดเป็นระบบ เป็นขั้นเป็นตอน", track: "IGD" },
            { text: "ทำให้ภาพเคลื่อนไหวและดูสมจริง", track: "AFX" },
            { text: "พูด เล่าเรื่อง และประสานคนให้ไปทางเดียวกัน", track: "DEN" }
        ]
    },
    {
        type: "story",
        id: "ch4_intro",
        imageKey: "ch4_intro",
        eyebrow: "บทที่ 4",
        title: "บทที่ 4 เพื่อนร่วมทาง",
        body: "ประตูหินเปิดออก และเธอไม่ได้เดินต่อคนเดียวอีกแล้ว (แล้วเก๊าอ่ะเตงงTT by ยมทูตสุดหล่อ)"
    },
    {
        type: "question",
        id: "s4_1",
        imageKey: "s4_1",
        eyebrow: "บทที่ 4 • เพื่อนร่วมทาง",
        title: "ฉาก 4.1 เจอเพื่อนสี่คน",
        text: "ที่ลานน้ำพุ เธอเจอดวงวิญญาณอีกสี่ตน แต่ละตนมีของที่ตัวเองยังทำไม่ได้ เธอเลือกเป็นคนที่…",
        options: [
            { text: "ช่วยวาดภาพให้ทุกคนเห็นตรงกัน", track: "DGA" },
            { text: "ทำไกด์ให้ทุกอย่างดูลงตัวและเป็นระเบียบ", track: "DGD" },
            { text: "คิดวิธีให้ทุกคนทำงานด้วยกันแล้วสนุก", track: "IGD" },
            { text: "ทำตัวอย่างสั้น ๆ ให้เห็นว่าแผนจะออกมาหน้าตาเป็นยังไง", track: "AFX" },
            { text: "เป็นคนกลางที่ทำให้ทุกคนอยากเดินต่อไปด้วยกัน", track: "DEN" }
        ]
    },
    {
        type: "question",
        id: "s4_2",
        imageKey: "s4_2",
        eyebrow: "บทที่ 4 • เพื่อนร่วมทาง",
        title: "ฉาก 4.2 เพื่อนเห็นไม่ตรงกัน",
        text: "กลางทางมีสองแยก ทีมเถียงกันว่าจะไปทางไหน เธอทำอะไร",
        options: [
            { text: "วาดแผนที่ให้เห็นภาพว่าแต่ละทางไปไหนบ้าง", track: "DGA" },
            { text: "ทำตารางเปรียบเทียบให้ตัดสินใจง่ายขึ้น", track: "DGD" },
            { text: "เสนอให้ลองไปทั้งสองทางแล้วดูผลลัพธ์", track: "IGD" },
            { text: "ทำภาพจำลองให้เห็นว่าปลายทางของแต่ละทางเป็นยังไง", track: "AFX" },
            { text: "ฟังทุกคนก่อน แล้วหาจุดที่ทุกคนรับได้", track: "DEN" }
        ]
    },
    {
        type: "question",
        id: "fog_wipe_climax",
        imageKey: "ch5_intro",
        interactiveType: "scratch_fog",
        eyebrow: "รอยต่อสู่คืนเทศกาล",
        title: "ปัดม่านหมอกสีเทาให้สลายไป",
        text: "หมอกเถ้าถ่านหนาทึบปกคลุมจัตุรัสใหญ่ ลากนิ้วหรือเมาส์ปัดหมอกสีเทาออกเพื่อปลุกสีสันของ Imagine City ให้ตื่นขึ้น!",
        options: []
    },
    {
        type: "story",
        id: "ch5_intro",
        imageKey: "ch5_intro",
        eyebrow: "บทที่ 5",
        title: "บทที่ 5 คืนเทศกาล",
        body: "ฟ้ามืดลงแล้ว ไฟทั่วเมืองเริ่มติด เหลือแค่เวทีใหญ่ที่ยังว่างอยู่",
        festival: true
    },
    {
        type: "question",
        id: "s5_1",
        imageKey: "s5_1",
        eyebrow: "บทที่ 5 • คืนเทศกาล",
        title: "ฉาก 5.1 ขึ้นเวที",
        text: "เวทีว่างเปล่ากำลังรอเธออยู่ ไฮไลต์ที่เธออยากมอบให้ทั้งเมืองคือ…",
        festival: true,
        options: [
            { text: "ภาพวาดขนาดยักษ์ที่คนทั้งเมืองเงยหน้ามอง", track: "DGA" },
            { text: "ภาพลักษณ์ใหม่ของเมือง ที่ทำให้ทุกมุมดูมีสไตล์เดียวกัน", track: "DGD" },
            { text: "เกมที่คนทั้งเมืองเข้ามาเล่นพร้อมกัน", track: "IGD" },
            { text: "โชว์ภาพเคลื่อนไหวกับเอฟเฟกต์ที่ทำให้ทั้งลานตะลึง", track: "AFX" },
            { text: "การแสดงสดที่ทุกคนมีส่วนร่วมได้", track: "DEN" }
        ]
    },
    {
        type: "question",
        id: "s5_2",
        imageKey: "s5_2",
        interactiveType: "hold_resonate",
        eyebrow: "บทที่ 5 • คืนเทศกาล",
        title: "ฉาก 5.2 สีกลับมาแล้ว",
        text: "เมื่อสีค่อย ๆ กลับมาทั่วเมือง ผู้คนหันมามองเธอ เลือกตัวตนที่อยากให้ทุกคนจดจำ แล้วกดค้างเพื่อปลดปล่อย Soul Resonance!",
        festival: true,
        isTieBreaker: true,
        options: [
            { text: "คนที่ให้กำเนิดตัวละครที่ทุกคนรัก", track: "DGA" },
            { text: "คนที่ทำให้เมืองนี้ดูดีและมีเอกลักษณ์", track: "DGD" },
            { text: "คนที่สร้างโลกให้ทุกคนได้เข้ามาเล่น", track: "IGD" },
            { text: "คนที่ทำให้สิ่งที่ดูเป็นไปไม่ได้กลายเป็นจริง", track: "AFX" },
            { text: "คนที่ทำให้ทุกคนมารวมกันได้", track: "DEN" }
        ]
    }
];

const FACTOR_OPTIONS = [
    "ค่าเทอม", "ทุนการศึกษา", "ชื่อเสียงมหาวิทยาลัย", "อาชีพหลังเรียนจบ",
    "ผลงานของรุ่นพี่", "การเดินทาง", "ความชอบของตัวเอง", "ผู้ปกครองสนับสนุน"
];
const WORK_OPTIONS = [
    "วาดรูป", "ออกแบบ", "ตัดต่อวิดีโอ", "ทำเกม",
    "จัดกิจกรรม", "ถ่ายคอนเทนต์", "ยังไม่เคยเลย"
];

/**
 * =========================================================
 * GAME STATE & DYNAMIC ENGINE
 * =========================================================
 */
let activeDeck = [];
let currentIndex = 0;
let selectedAnswers = {}; // เก็บประวัติตัวเลือกที่เลือกไว้ในแต่ละฉากตาม slide.id
let answersMap = {};      // คงไว้ซิงก์ข้อมูลคำตอบสำหรับคำนวณคะแนน
let trackScores = { DGA: 0, DGD: 0, IGD: 0, AFX: 0, DEN: 0 };
let selectedDistrictTags = {};
let shuffledCache = {};
let selectedFactors = [];
let selectedWorks = [];
let travelerData = {};
let isAdvancing = false;
let pendingWeaponOption = null;
let pendingResonateOption = null;
let resonateCharge = 0;
let resonateInterval = null;
let scratchCompleted = false;
let currentColorLevel = 0;

// กำหนดระดับการคืนสีตามฉากของเรื่อง (0: ไร้สี -> 1: บทที่ 1 -> 2: บทที่ 2 -> 3: บทที่ 3-4 -> 4: บทที่ 5 คืนเทศกาล)
function getSlideColorLevel(slide) {
    if (!slide) return 0;
    if (slide.festival || slide.id === "fog_wipe_climax" && scratchCompleted) return 4;
    const id = slide.id || "";
    if (id.startsWith("ch3") || id.startsWith("district_") || id === "gate_test" || id.startsWith("ch4") || id.startsWith("s4_") || id === "fog_wipe_climax") {
        return 3;
    }
    if (id.startsWith("ch2") || id.startsWith("s2_")) {
        return 2;
    }
    if (id.startsWith("ch1") || id.startsWith("s1_")) {
        return 1;
    }
    return 0;
}

// อัปเดตโทนสีของโลก Imagine City พร้อมคลื่นแสงวิญญาณแผ่ขยายเมื่อเข้าสู่ระดับสีใหม่
function applyWorldColorLevel(level) {
    const targetLevel = Math.max(0, Math.min(4, level));
    const isLevelUp = targetLevel > currentColorLevel;
    currentColorLevel = targetLevel;

    document.body.classList.remove("color-stage-1", "color-stage-2", "color-stage-3", "color-restored");
    if (targetLevel === 1) document.body.classList.add("color-stage-1");
    else if (targetLevel === 2) document.body.classList.add("color-stage-2");
    else if (targetLevel === 3) document.body.classList.add("color-stage-3");
    else if (targetLevel === 4) document.body.classList.add("color-restored");

    if (isLevelUp) {
        const waveColors = {
            1: "rgba(167, 139, 250, 0.35)",
            2: "rgba(56, 189, 248, 0.42)",
            3: "rgba(232, 121, 249, 0.46)",
            4: "rgba(250, 204, 21, 0.55)"
        };
        const wave = document.createElement("div");
        wave.className = "color-awakening-wave";
        wave.style.setProperty("--wave-color", waveColors[targetLevel] || "rgba(168, 85, 247, 0.4)");
        document.body.appendChild(wave);
        setTimeout(() => wave.remove(), 1400);
    }
}

const SCORED_SLIDE_IDS = [
    "s1_1", "s1_2", "s1_3",
    "s2_1", "s2_2", "s2_3",
    "gate_test",
    "s4_1", "s4_2",
    "s5_1", "s5_2"
];
const CHAPTER_1_AND_2_IDS = ["s1_1", "s1_2", "s1_3", "s2_1", "s2_2", "s2_3"];

// คำนวณคะแนนและแท็กอาชีพทั้งหมดใหม่จาก selectedAnswers เพื่อป้องกันคะแนนเบิ้ลเวลาเปลี่ยนคำตอบ
function recalculateScoresFromHistory() {
    trackScores = { DGA: 0, DGD: 0, IGD: 0, AFX: 0, DEN: 0 };
    selectedDistrictTags = {};

    Object.entries(selectedAnswers).forEach(([slideId, record]) => {
        if (!record || !record.option) return;
        const opt = record.option;

        if (SCORED_SLIDE_IDS.includes(slideId) && opt.track) {
            trackScores[opt.track] = (trackScores[opt.track] || 0) + 1;
        }
        if (slideId.startsWith("district_") && Array.isArray(opt.careers)) {
            selectedDistrictTags[slideId] = [...opt.careers];
        }
    });
}

// บันทึกคำตอบของฉากพร้อมดัชนีปุ่ม คะแนน และแท็ก
function recordSlideSelection(slide, optionObj, optionIndex) {
    selectedAnswers[slide.id] = {
        index: optionIndex,
        text: optionObj.text,
        track: optionObj.track || null,
        careers: optionObj.careers ? [...optionObj.careers] : [],
        option: optionObj
    };
    answersMap[slide.id] = optionObj;
    recalculateScoresFromHistory();
}

// พระจันทร์เสี้ยวตอบสนองตามสายพลังที่ผู้เล่นเลือก (Reactive Crescent Moon)
function triggerMoonReaction(trackCode, resonateFull = false) {
    const moon = document.getElementById("se-moon-svg");
    if (!moon) return;

    moon.classList.remove("react-wink", "react-wide", "react-grin", "react-resonate");
    void moon.offsetWidth;

    if (resonateFull) {
        moon.classList.add("react-resonate", "react-grin");
        return;
    }

    if (trackCode === "DEN" || trackCode === "IGD") {
        moon.classList.add("react-wink", "react-grin");
    } else if (trackCode === "AFX" || trackCode === "DGA") {
        moon.classList.add("react-wide");
    } else {
        moon.classList.add("react-grin");
    }

    setTimeout(() => {
        moon.classList.remove("react-wink", "react-wide", "react-grin");
    }, 1100);
}

// ไอคอน SVG อาวุธคู่ใจสำหรับแต่ละสายในฉาก 1.2
function getWeaponSvgIcon(trackCode) {
    const icons = {
        DGA: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19l7-7 3 3-7 7-3-3z"/><path d="M18 13l-1.5-7.5L2 2l3.5 14.5L13 18l5-5z"/><path d="M2 2l7.586 7.586"/><circle cx="11" cy="11" r="2"/></svg>`,
        DGD: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>`,
        IGD: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="2" y="6" width="20" height="12" rx="4"/><path d="M6 12h4"/><path d="M8 10v4"/><circle cx="15" cy="11" r="1" fill="currentColor"/><circle cx="18" cy="13" r="1" fill="currentColor"/></svg>`,
        AFX: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><polygon points="12 2 19 8.5 12 22 5 8.5 12 2"/><polyline points="5 8.5 12 12 19 8.5"/><line x1="12" y1="2" x2="12" y2="22"/></svg>`,
        DEN: `<svg class="w-8 h-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 2a3 3 0 0 0-3 3v7a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="22"/><line x1="8" y1="22" x2="16" y2="22"/></svg>`
    };
    return icons[trackCode] || icons.DGA;
}

// สุ่มลำดับอาร์เรย์ (Fisher-Yates)
function shuffleArray(arr) {
    const copy = [...arr];
    for (let i = copy.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
}

document.addEventListener("DOMContentLoaded", () => {
    renderCustomImage("art-title", "title");
    initPassFormTags();
});

// แสดงรูปภาพจาก customImages[key] หากว่างให้ซ่อนคอนเทนเนอร์สะอาดตา
function renderCustomImage(containerId, imageKey) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const url = (customImages[imageKey] || "").trim();
    if (url !== "") {
        container.innerHTML = "";
        container.classList.remove("hidden");
        const img = document.createElement("img");
        img.src = url;
        img.alt = imageKey;
        img.className = "max-w-full max-h-full w-auto h-auto object-contain rounded-xl mx-auto";
        img.onerror = () => {
            container.innerHTML = "";
            container.classList.add("hidden");
        };
        container.appendChild(img);
    } else {
        container.innerHTML = "";
        container.classList.add("hidden");
    }
}

function showScreen(screenId) {
    ["screen-title", "screen-stage", "screen-pass", "screen-result"].forEach(id => {
        document.getElementById(id).classList.add("hidden");
    });
    const target = document.getElementById(screenId);
    target.classList.remove("hidden");
    retriggerAnimation(target, "stage-smooth-enter");

    const backBtn = document.getElementById("back-btn");
    if (screenId === "screen-title" || screenId === "screen-result") {
        backBtn.classList.add("hidden");
    } else {
        backBtn.classList.remove("hidden");
    }
    window.scrollTo({ top: 0, behavior: "auto" });
}

function startGame() {
    activeDeck = [...PART1_SLIDES];
    currentIndex = 0;
    selectedAnswers = {};
    answersMap = {};
    trackScores = { DGA: 0, DGD: 0, IGD: 0, AFX: 0, DEN: 0 };
    selectedDistrictTags = {};
    shuffledCache = {};
    scratchCompleted = false;
    applyWorldColorLevel(0);
    showScreen("screen-stage");
    renderSlide();
}

// สร้างฉากบทที่ 3 (ย่านของเธอ) จากคะแนนหลังจบฉาก 2.3
function buildChapter3Slides() {
    const counts = { DGA: 0, DGD: 0, IGD: 0, AFX: 0, DEN: 0 };
    CHAPTER_1_AND_2_IDS.forEach(id => {
        const record = selectedAnswers[id];
        if (record && record.track) {
            counts[record.track]++;
        }
    });

    const sorted = Object.entries(counts).sort((a, b) => b[1] - a[1]);
    const topCode = sorted[0][0];
    const topScore = sorted[0][1];
    const secondCode = sorted[1][0];
    const secondScore = sorted[1][1];

    const slides = [
        {
            type: "story",
            id: "ch3_intro",
            imageKey: "ch3_intro",
            eyebrow: "บทที่ 3",
            title: "บทที่ 3 ย่านของเธอ",
            body: "ดวงไฟพาเธอเดินลึกเข้ามาในย่านที่สอดคล้องกับตัวตนของเธอมากที่สุด..."
        },
        {
            type: "question",
            ...DISTRICT_SCENES[topCode]
        }
    ];

    // หากคะแนนอันดับ 1 และ 2 ห่างกันไม่เกิน 1 คะแนน ให้เดินสำรวจทั้ง 2 ย่าน
    if ((topScore - secondScore) <= 1) {
        slides.push({
            type: "question",
            ...DISTRICT_SCENES[secondCode]
        });
    }

    return slides;
}

// รีเซ็ตเกมเพื่อเล่นใหม่ทั้งหมด
function restartWholeGame() {
    activeDeck = [];
    currentIndex = 0;
    selectedAnswers = {};
    answersMap = {};
    trackScores = { DGA: 0, DGD: 0, IGD: 0, AFX: 0, DEN: 0 };
    selectedDistrictTags = {};
    shuffledCache = {};
    selectedFactors = [];
    selectedWorks = [];
    travelerData = {};
    scratchCompleted = false;

    const formEl = document.getElementById("traveler-form");
    if (formEl) formEl.reset();

    document.querySelectorAll("#factors-group button, #works-group button").forEach(btn => {
        btn.className = "spring-pill px-4 py-2 text-base sm:text-[17px] bg-white/5 text-zinc-300 cursor-pointer";
    });

    applyWorldColorLevel(0);
    renderCustomImage("art-title", "title");
    showScreen("screen-title");
}

// รีเซ็ตแอนิเมชันของ Element ให้เล่นซ้ำทุกครั้งที่เปลี่ยนฉาก
function retriggerAnimation(el, animClass) {
    if (!el) return;
    el.classList.remove(animClass);
    void el.offsetWidth;
    el.classList.add(animClass);
}

// แปลงเครื่องหมายคำพูด "..." ให้เป็นไฮไลต์เรืองแสงสไตล์ Soul Eater และป้องกัน XSS
function formatSoulDialogueHTML(rawText) {
    const escaped = rawText
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;");
    return escaped.replace(/"([^"]+)"/g, '<span class="soul-quote-highlight">"$1"</span>');
}

// แสดงข้อความเล่าเรื่องแบบทยอยเผยทีละย่อหน้า/บรรทัด (Line-by-Line Staggered Reveal)
function renderAnimatedStoryLines(containerEl, rawText, stepDelay = 0.16) {
    if (!containerEl) return;
    containerEl.innerHTML = "";
    const lines = rawText.split("\n").filter(line => line.trim() !== "");
    lines.forEach((line, idx) => {
        const span = document.createElement("span");
        span.className = "story-line-segment";
        span.style.animationDelay = `${(idx * stepDelay).toFixed(2)}s`;
        span.innerHTML = formatSoulDialogueHTML(line);
        containerEl.appendChild(span);
    });
}

// คลิกพื้นที่ข้อความเล่าเรื่องเพื่อแสดงข้อความทั้งหมดทันที (Fast-forward)
function revealAllStoryText() {
    const segments = document.querySelectorAll("#story-body .story-line-segment");
    segments.forEach(seg => {
        seg.style.animationDelay = "0s";
        seg.style.animationDuration = "0.12s";
        seg.style.opacity = "1";
        seg.style.transform = "none";
        seg.style.filter = "none";
    });
}

function renderSlide() {
    const slide = activeDeck[currentIndex];
    if (!slide) {
        renderCustomImage("art-passport", "pass_card");
        showScreen("screen-pass");
        return;
    }

    // ไล่ระดับสีของ Imagine City ตามบทและเนื้อเรื่อง (0 -> 1 -> 2 -> 3 -> 4)
    applyWorldColorLevel(getSlideColorLevel(slide));

    // อัปเดต Progress Bar (Soul Resonance Gauge)
    const estimatedTotal = Math.max(activeDeck.length + 2, 22);
    const pct = Math.min(94, Math.round(((currentIndex + 1) / estimatedTotal) * 100));
    document.getElementById("top-progress").style.width = `${pct}%`;
    const pctLabel = document.getElementById("progress-percent-label");
    if (pctLabel) pctLabel.textContent = `${pct}%`;

    const eyebrowEl = document.getElementById("slide-eyebrow");
    eyebrowEl.textContent = slide.eyebrow || "";
    retriggerAnimation(eyebrowEl, "se-eyebrow-badge");

    renderCustomImage("art-stage", slide.imageKey);

    const storyBox = document.getElementById("mode-story");
    const questionBox = document.getElementById("mode-question");
    const listEl = document.getElementById("choices-list");
    const weaponArea = document.getElementById("weapon-picker-area");
    const scratchArea = document.getElementById("scratch-fog-area");
    const resonateArea = document.getElementById("hold-resonate-area");

    // ซ่อนพื้นที่ Interactive พิเศษทั้งหมดก่อน
    weaponArea.classList.add("hidden");
    scratchArea.classList.add("hidden");
    resonateArea.classList.add("hidden");
    listEl.classList.remove("hidden");
    document.body.classList.remove("is-resonating");

    if (slide.type === "story") {
        storyBox.classList.remove("hidden");
        questionBox.classList.add("hidden");
        retriggerAnimation(storyBox, "stage-smooth-enter");
        questionBox.classList.add("hidden");

        const storyTitleEl = document.getElementById("story-title");
        storyTitleEl.textContent = slide.title;
        retriggerAnimation(storyTitleEl, "anim-kinetic-up");

        const storyBodyEl = document.getElementById("story-body");
        renderAnimatedStoryLines(storyBodyEl, slide.body, 0.18);

        const nextWrapEl = document.getElementById("story-next-wrap");
        retriggerAnimation(nextWrapEl, "anim-subtitle-float");
    } else {
        storyBox.classList.add("hidden");
        questionBox.classList.remove("hidden");
        retriggerAnimation(questionBox, "stage-smooth-enter");
        const qTitleEl = document.getElementById("question-title");
        qTitleEl.textContent = slide.title;
        retriggerAnimation(qTitleEl, "anim-kinetic-up");

        const qTextEl = document.getElementById("question-text");
        renderAnimatedStoryLines(qTextEl, slide.text, 0.12);

        // โหมดที่ 2: ปัดหมอกสีเทาเพื่อคืนสี (Scratch / Wipe Fog Canvas)
        if (slide.interactiveType === "scratch_fog") {
            listEl.classList.add("hidden");
            scratchArea.classList.remove("hidden");
            initScratchFogCanvas(slide);
            return;
        }

        if (!shuffledCache[slide.id]) {
            shuffledCache[slide.id] = shuffleArray(slide.options);
        }

        const optionsToRender = shuffledCache[slide.id];
        const savedRecord = selectedAnswers[slide.id];

        // โหมดที่ 1: เลือกหยิบอาวุธคู่ใจ (Interactive Soul Weapon Cards)
        if (slide.interactiveType === "weapon_select") {
            listEl.classList.add("hidden");
            weaponArea.classList.remove("hidden");
            renderSoulWeaponCards(slide, optionsToRender, savedRecord);
            return;
        }

        // โหมดที่ 3: กดค้างเพื่อชาร์จพลังวิญญาณ (Hold to Resonate - ฉาก 5.2)
        if (slide.interactiveType === "hold_resonate") {
            listEl.innerHTML = "";
            optionsToRender.forEach((opt, idx) => {
                const isPicked = savedRecord && (savedRecord.index === idx || savedRecord.text === opt.text);
                const btn = document.createElement("button");
                btn.type = "button";
                btn.className = `choice-btn w-full px-5 py-4 flex items-center justify-between gap-3.5 text-left cursor-pointer ${isPicked ? "picked is-selected" : ""}`;
                btn.innerHTML = `
                            <div class="flex items-center gap-3.5 min-w-0">
                                <span class="choice-star flex-shrink-0 text-base">✦</span>
                                <span class="font-story text-lg sm:text-[20px] text-zinc-100 leading-snug">${formatSoulDialogueHTML(opt.text)}</span>
                            </div>
                            ${isPicked ? `<span class="choice-selected-tag">✦ เลือกแล้ว</span>` : ""}
                        `;
                btn.onclick = (e) => {
                    triggerClickBurstEffect(e.clientX, e.clientY, btn);
                    document.querySelectorAll("#choices-list .choice-btn").forEach(el => {
                        el.classList.remove("picked", "is-selected");
                        const oldTag = el.querySelector(".choice-selected-tag");
                        if (oldTag) oldTag.remove();
                    });
                    btn.classList.add("picked", "is-selected");
                    btn.insertAdjacentHTML("beforeend", `<span class="choice-selected-tag">✦ เลือกแล้ว</span>`);
                    recordSlideSelection(slide, opt, idx);
                    triggerMoonReaction(opt.track);
                    showHoldResonateOrb(slide, opt);
                };
                listEl.appendChild(btn);
            });
            return;
        }

        // ตัวเลือกคำตอบปกติ: กดแล้วไฮไลต์ทันทีและไปหน้าถัดไปอัตโนมัติ (480ms)
        listEl.innerHTML = "";
        optionsToRender.forEach((opt, idx) => {
            const isPicked = savedRecord && (savedRecord.index === idx || savedRecord.text === opt.text);
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = `choice-btn w-full px-5 py-4 flex items-center justify-between gap-3.5 text-left cursor-pointer ${isPicked ? "picked is-selected" : ""}`;
            btn.innerHTML = `
                        <div class="flex items-center gap-3.5 min-w-0">
                            <span class="choice-star flex-shrink-0 text-base">✦</span>
                            <span class="font-story text-lg sm:text-[20px] text-zinc-100 leading-snug">${formatSoulDialogueHTML(opt.text)}</span>
                        </div>
                        ${isPicked ? `<span class="choice-selected-tag">✦ เลือกแล้ว</span>` : ""}
                    `;
            btn.onclick = (e) => {
                if (isAdvancing) return;
                triggerClickBurstEffect(e.clientX, e.clientY, btn);
                selectOption(slide, opt, btn, idx);
            };
            listEl.appendChild(btn);
        });
    }
}

// สร้างประกายวงแหวนแสงวิญญาณตรงจุดที่คลิก และลำแสงฟันพาดผ่านปุ่ม
function triggerClickBurstEffect(clientX, clientY, targetEl) {
    if (typeof clientX === "number" && typeof clientY === "number" && (clientX > 0 || clientY > 0)) {
        const ring = document.createElement("div");
        ring.className = "soul-burst-ring";
        ring.style.left = `${clientX}px`;
        ring.style.top = `${clientY}px`;
        document.body.appendChild(ring);
        setTimeout(() => ring.remove(), 550);
    }
    if (targetEl) {
        const slash = document.createElement("span");
        slash.className = "choice-slash-effect";
        targetEl.appendChild(slash);
        setTimeout(() => slash.remove(), 500);
    }
}

function renderSoulWeaponCards(slide, options, savedRecord) {
    const grid = document.getElementById("weapon-cards-grid");
    grid.innerHTML = "";
    pendingWeaponOption = savedRecord ? savedRecord.option : null;

    options.forEach((opt, idx) => {
        const isSelected = pendingWeaponOption && pendingWeaponOption.track === opt.track;
        const card = document.createElement("button");
        card.type = "button";
        card.style.setProperty("--weapon-aura", opt.aura);
        card.style.setProperty("--weapon-glow", opt.glow);
        card.className = `weapon-card p-4 flex items-center gap-3.5 cursor-pointer ${isSelected ? "selected is-selected" : ""}`;
        card.innerHTML = `
                    <div class="weapon-icon-ring flex-shrink-0 w-14 h-14 rounded-lg bg-white/5 flex items-center justify-center" style="color: ${opt.aura}">
                        ${getWeaponSvgIcon(opt.track)}
                    </div>
                    <div class="flex-1 min-w-0">
                        <div class="flex items-center justify-between gap-2">
                            <p class="font-display text-sm sm:text-base font-bold tracking-wider uppercase" style="color: ${opt.aura}">${opt.weaponName}</p>
                            <span class="weapon-selected-badge choice-selected-tag">✦ เลือกแล้ว</span>
                        </div>
                        <p class="font-story text-base sm:text-[17px] text-zinc-100 leading-snug mt-1">${opt.text}</p>
                    </div>
                `;
        // กดเลือกอาวุธคู่ใจแล้วไฮไลต์ทันทีพร้อมไปฉากถัดไปอัตโนมัติ (480ms)
        card.onclick = (e) => {
            if (isAdvancing) return;
            triggerClickBurstEffect(e.clientX, e.clientY, card);
            pendingWeaponOption = opt;
            document.querySelectorAll("#weapon-cards-grid .weapon-card").forEach(c => c.classList.remove("selected", "is-selected"));
            card.classList.add("selected", "is-selected");
            selectOption(slide, opt, null, idx);
        };
        grid.appendChild(card);
    });
}

// =========================================================
// 2. LOGIC: ปัดหมอกสีเทาเพื่อคืนสี (Scratch / Wipe Fog Canvas)
// =========================================================
function initScratchFogCanvas(slide) {
    scratchCompleted = false;
    const canvas = document.getElementById("scratch-canvas");
    const pctLabel = document.getElementById("scratch-pct-label");
    const skipBtn = document.getElementById("scratch-skip-btn");
    canvas.classList.remove("shattered");
    pctLabel.textContent = "0%";
    skipBtn.classList.add("hidden");

    clearTimeout(window._scratchSkipTimer);
    window._scratchSkipTimer = setTimeout(() => {
        if (!scratchCompleted) skipBtn.classList.remove("hidden");
    }, 3500);

    const rect = canvas.parentElement.getBoundingClientRect();
    canvas.width = rect.width || 500;
    canvas.height = rect.height || 230;
    const ctx = canvas.getContext("2d");

    // วาดม่านหมอกเถ้าถ่านสีเทาปกคลุม
    const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
    grad.addColorStop(0, "#27272a");
    grad.addColorStop(0.5, "#18181b");
    grad.addColorStop(1, "#3f3f46");
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    // จุดฝุ่นเถ้าถ่านตกแต่งบนม่านหมอก
    ctx.fillStyle = "rgba(255,255,255,0.08)";
    for (let i = 0; i < 45; i++) {
        ctx.beginPath();
        ctx.arc(Math.random() * canvas.width, Math.random() * canvas.height, Math.random() * 4 + 1, 0, Math.PI * 2);
        ctx.fill();
    }

    ctx.fillStyle = "#d4d4d8";
    ctx.font = "600 16px 'Prompt', sans-serif";
    ctx.textAlign = "center";
    ctx.fillText("✦ ลากนิ้วหรือเมาส์ปัดหมอกสีเทาออก ✦", canvas.width / 2, canvas.height / 2 + 5);

    let isDrawing = false;
    let lastCheck = 0;

    function scratchAt(clientX, clientY) {
        if (scratchCompleted) return;
        const bounds = canvas.getBoundingClientRect();
        const x = (clientX - bounds.left) * (canvas.width / bounds.width);
        const y = (clientY - bounds.top) * (canvas.height / bounds.height);

        ctx.globalCompositeOperation = "destination-out";
        ctx.beginPath();
        ctx.arc(x, y, 34, 0, Math.PI * 2);
        ctx.fill();

        const now = Date.now();
        if (now - lastCheck > 140) {
            lastCheck = now;
            const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
            let cleared = 0;
            const totalSample = pixels.length / 16;
            for (let i = 3; i < pixels.length; i += 16) {
                if (pixels[i] === 0) cleared++;
            }
            const pct = Math.min(100, Math.round((cleared / totalSample) * 100));
            pctLabel.textContent = `${pct}%`;

            if (pct >= 52) {
                completeScratchStage(false);
            }
        }
    }

    canvas.onpointerdown = (e) => {
        isDrawing = true;
        scratchAt(e.clientX, e.clientY);
    };
    canvas.onpointermove = (e) => {
        if (isDrawing) scratchAt(e.clientX, e.clientY);
    };
    window.onpointerup = () => {
        isDrawing = false;
    };
}

function completeScratchStage(instant) {
    if (scratchCompleted) return;
    scratchCompleted = true;
    clearTimeout(window._scratchSkipTimer);

    const canvas = document.getElementById("scratch-canvas");
    const pctLabel = document.getElementById("scratch-pct-label");
    canvas.classList.add("shattered");
    pctLabel.textContent = "100%";

    applyWorldColorLevel(4);
    triggerMoonReaction("AFX", true);
    showToast("ม่านหมอกสลายไปแล้ว! สีสันกำลังกลับคืนสู่เมือง");

    setTimeout(() => {
        advanceStep();
    }, instant ? 450 : 950);
}

// =========================================================
// 3. LOGIC: กดค้างเพื่อชาร์จพลังวิญญาณ (Hold to Resonate)
// =========================================================
function showHoldResonateOrb(slide, chosenOpt) {
    pendingResonateOption = chosenOpt;
    const area = document.getElementById("hold-resonate-area");
    const label = document.getElementById("resonate-selected-label");
    const orbBtn = document.getElementById("resonate-orb-btn");
    const ring = document.getElementById("resonate-ring-progress");
    const pctText = document.getElementById("resonate-pct-text");

    label.textContent = `ตัวตนที่เลือก: "${chosenOpt.text}"`;
    area.classList.remove("hidden");

    resonateCharge = 0;
    const circumference = 477.5;
    ring.style.strokeDashoffset = circumference;
    pctText.textContent = "0%";

    let isHolding = false;
    let waveTick = 0;
    clearInterval(resonateInterval);

    resonateInterval = setInterval(() => {
        if (isHolding) {
            resonateCharge = Math.min(100, resonateCharge + 3.2);
            document.body.classList.add("is-resonating");
            orbBtn.classList.add("holding");

            // ขยายขนาดและเร่งแสงออร่าของดวงวิญญาณตามระดับชาร์จ
            const scaleBoost = 0.96 + (resonateCharge / 100) * 0.22;
            const glowSpread = 28 + (resonateCharge / 100) * 55;
            orbBtn.style.transform = `scale(${scaleBoost.toFixed(3)})`;
            orbBtn.style.boxShadow = `0 0 ${glowSpread}px rgba(250, 204, 21, 0.85), inset 0 0 32px rgba(244, 63, 94, 0.8)`;

            // ปล่อยวงแหวนคลื่นพลังขยายตัวทุกจังหวะที่กดค้าง
            waveTick++;
            if (waveTick % 6 === 0) {
                const wave = document.createElement("span");
                wave.className = "resonate-wave-ring";
                orbBtn.appendChild(wave);
                setTimeout(() => wave.remove(), 880);
            }
        } else {
            resonateCharge = Math.max(0, resonateCharge - 2.4);
            document.body.classList.remove("is-resonating");
            orbBtn.classList.remove("holding");
            orbBtn.style.transform = "";
            orbBtn.style.boxShadow = "";
        }

        const rounded = Math.round(resonateCharge);
        pctText.textContent = `${rounded}%`;
        ring.style.strokeDashoffset = circumference - (resonateCharge / 100) * circumference;

        if (resonateCharge >= 100) {
            clearInterval(resonateInterval);
            document.body.classList.remove("is-resonating");
            orbBtn.classList.remove("holding");
            orbBtn.style.transform = "";
            orbBtn.style.boxShadow = "";

            // แฟลชแสงระเบิดพลังวิญญาณเต็มหน้าจอ
            const flash = document.createElement("div");
            flash.className = "resonate-flash-overlay";
            document.body.appendChild(flash);
            setTimeout(() => flash.remove(), 780);

            triggerMoonReaction(chosenOpt.track, true);
            showToast("SOUL RESONANCE 100%! ปลดปล่อยพลังสำเร็จ!");
            const savedIdx = selectedAnswers[slide.id] ? selectedAnswers[slide.id].index : 0;
            selectOption(slide, chosenOpt, null, savedIdx);
        }
    }, 40);

    orbBtn.onpointerdown = (e) => {
        e.preventDefault();
        isHolding = true;
    };
    const stopHold = () => {
        isHolding = false;
    };
    orbBtn.onpointerup = stopHold;
    orbBtn.onpointerleave = stopHold;
    orbBtn.onpointercancel = stopHold;
}

function selectOption(slide, optionObj, btnEl, optionIndex = 0) {
    if (isAdvancing) return;
    isAdvancing = true;

    // บันทึก/อัปเดตตัวเลือกและคำนวณคะแนนใหม่ (หักของเก่า + บวกของใหม่)
    recordSlideSelection(slide, optionObj, optionIndex);

    if (optionObj && optionObj.track) {
        triggerMoonReaction(optionObj.track);
    }

    if (btnEl) {
        document.querySelectorAll("#choices-list .choice-btn").forEach(el => {
            el.classList.remove("picked", "is-selected");
            const oldTag = el.querySelector(".choice-selected-tag");
            if (oldTag) oldTag.remove();
        });
        btnEl.classList.add("picked", "is-selected");
        btnEl.insertAdjacentHTML("beforeend", `<span class="choice-selected-tag">✦ เลือกแล้ว</span>`);
    }

    if (slide.triggersBranch) {
        const branchSlides = buildChapter3Slides();
        activeDeck = [...PART1_SLIDES, ...branchSlides, ...PART2_SLIDES];
    }

    setTimeout(() => {
        isAdvancing = false;
        advanceStep();
    }, 480);
}

function advanceStep() {
    clearInterval(resonateInterval);
    document.body.classList.remove("is-resonating");
    if (currentIndex < activeDeck.length - 1) {
        currentIndex++;
        renderSlide();
        window.scrollTo({ top: 0, behavior: "auto" });
    } else {
        renderCustomImage("art-passport", "pass_card");
        showScreen("screen-pass");
    }
}

function handleBack() {
    clearInterval(resonateInterval);
    document.body.classList.remove("is-resonating");
    if (!document.getElementById("screen-pass").classList.contains("hidden")) {
        showScreen("screen-stage");
        currentIndex = activeDeck.length - 1;
        renderSlide();
        return;
    }
    if (currentIndex > 0) {
        currentIndex--;
        renderSlide();
    } else {
        applyWorldColorLevel(0);
        showScreen("screen-title");
    }
}

// =========================================================
// 4. TRAVELER PASS & FINALE RESULT ENGINE
// =========================================================
function initPassFormTags() {
    const factorsContainer = document.getElementById("factors-group");
    const worksContainer = document.getElementById("works-group");
    if (!factorsContainer || !worksContainer) return;

    factorsContainer.innerHTML = "";
    FACTOR_OPTIONS.forEach(factor => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = factor;
        btn.className = "spring-pill px-4 py-2 text-base sm:text-[17px] bg-white/5 text-zinc-300 cursor-pointer border border-white/15";
        btn.onclick = () => {
            const idx = selectedFactors.indexOf(factor);
            if (idx > -1) {
                selectedFactors.splice(idx, 1);
                btn.className = "spring-pill px-4 py-2 text-base sm:text-[17px] bg-white/5 text-zinc-300 cursor-pointer border border-white/15";
            } else {
                if (selectedFactors.length >= 2) {
                    showToast("เลือกได้สูงสุด 2 ข้อครับ");
                    return;
                }
                selectedFactors.push(factor);
                btn.className = "spring-pill active px-4 py-2 text-base sm:text-[17px] bg-rose-500 text-white font-semibold cursor-pointer border border-rose-400";
            }
        };
        factorsContainer.appendChild(btn);
    });

    worksContainer.innerHTML = "";
    WORK_OPTIONS.forEach(work => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = work;
        btn.className = "spring-pill px-4 py-2 text-base sm:text-[17px] bg-white/5 text-zinc-300 cursor-pointer border border-white/15";
        btn.onclick = () => {
            const idx = selectedWorks.indexOf(work);
            if (idx > -1) {
                selectedWorks.splice(idx, 1);
                btn.className = "spring-pill px-4 py-2 text-base sm:text-[17px] bg-white/5 text-zinc-300 cursor-pointer border border-white/15";
            } else {
                selectedWorks.push(work);
                btn.className = "spring-pill active px-4 py-2 text-base sm:text-[17px] bg-amber-400 text-zinc-950 font-semibold cursor-pointer border border-amber-300";
            }
        };
        worksContainer.appendChild(btn);
    });
}

function submitTravelerPass(e) {
    e.preventDefault();
    travelerData = {
        nickname: document.getElementById("pass-nickname").value.trim(),
        grade: document.getElementById("pass-grade").value,
        stream: document.getElementById("pass-stream").value,
        province: document.getElementById("pass-province").value.trim(),
        source: document.getElementById("pass-source").value,
        factors: [...selectedFactors],
        stage: document.getElementById("pass-stage").value,
        works: [...selectedWorks],
        channel: document.getElementById("pass-channel").value
    };
    computeAndShowFinale();
}

function skipTravelerPass() {
    travelerData = {};
    computeAndShowFinale();
}

function computeAndShowFinale() {
    recalculateScoresFromHistory();
    applyWorldColorLevel(4);
    triggerMoonReaction("AFX", true);

    const tieBreakerTrack = selectedAnswers["s5_2"] ? selectedAnswers["s5_2"].track : null;

    const sorted = Object.entries(trackScores).sort((a, b) => {
        if (b[1] !== a[1]) return b[1] - a[1];
        if (tieBreakerTrack) {
            if (a[0] === tieBreakerTrack) return -1;
            if (b[0] === tieBreakerTrack) return 1;
        }
        return 0;
    });

    const firstCode = sorted[0][0];
    const firstScore = sorted[0][1];
    const secondCode = sorted[1][0];
    const secondScore = sorted[1][1];

    const isHybrid = (firstScore - secondScore) <= 1;
    const primaryTrack = TRACKS[firstCode];
    const secondaryTrack = TRACKS[secondCode];

    const nickname = travelerData.nickname ? `คุณ${travelerData.nickname}` : "นักเดินทาง";
    document.getElementById("result-greeting").textContent = `ฉากจบ • ${nickname} คือนักเดินทางแบบไหน`;

    if (isHybrid) {
        const pairKey = [firstCode, secondCode].sort().join("+");
        const hybridRoleTitle = HYBRID_TITLES[pairKey] || primaryTrack.roleTitle;
        const hybridImageKey = `res_${[firstCode, secondCode].sort().join("_")}`;

        renderCustomImage("art-result", customImages[hybridImageKey] ? hybridImageKey : `res_${firstCode}`);
        document.getElementById("result-codes").textContent = `[${firstCode} × ${secondCode}]`;
        document.getElementById("result-title").textContent = hybridRoleTitle;
        document.getElementById("result-major").textContent = `เรียนได้ที่: ${primaryTrack.majorFull} × ${secondaryTrack.majorFull} • SDM`;
        document.getElementById("result-desc").innerHTML = formatSoulDialogueHTML(
            `${primaryTrack.desc}\nผสานพลังร่วมกับจิตวิญญาณของ${secondaryTrack.majorFull} ที่ช่วยเติมเต็มอีกครึ่งหนึ่งของเธอได้อย่างลงตัว`
        );
    } else {
        renderCustomImage("art-result", `res_${firstCode}`);
        document.getElementById("result-codes").textContent = `[${firstCode}]`;
        document.getElementById("result-title").textContent = primaryTrack.roleTitle;
        document.getElementById("result-major").textContent = `เรียนได้ที่: ${primaryTrack.majorFull} • School of Digital Media (SDM)`;
        document.getElementById("result-desc").innerHTML = formatSoulDialogueHTML(primaryTrack.desc);
    }

    // รวมรายชื่ออาชีพและไฮไลต์อาชีพที่เลือกไว้ในบทที่ 3
    const highlightedCareers = Object.values(selectedDistrictTags).flat();
    const combinedCareers = isHybrid
        ? [...new Set([...primaryTrack.careers.slice(0, 6), ...secondaryTrack.careers.slice(0, 4)])]
        : [...primaryTrack.careers];

    const orderedCareers = [
        ...highlightedCareers.filter(c => combinedCareers.includes(c)),
        ...combinedCareers.filter(c => !highlightedCareers.includes(c))
    ];

    document.getElementById("result-careers").innerHTML = orderedCareers.map(career => {
        if (highlightedCareers.includes(career)) {
            return `<span class="text-amber-300 font-semibold">★ ${career}</span>`;
        }
        return career;
    }).join(" • ");

    renderTrackExplorerTabs(firstCode);
    showScreen("screen-result");
}

function renderTrackExplorerTabs(activeCode) {
    const container = document.getElementById("track-explorer-tabs");
    if (!container) return;
    container.innerHTML = "";

    Object.values(TRACKS).forEach(track => {
        const isCurrent = track.code === activeCode;
        const btn = document.createElement("button");
        btn.type = "button";
        btn.textContent = `${track.code} • ${track.roleTitle}`;
        btn.className = `spring-pill px-4 py-2 text-sm sm:text-base cursor-pointer border ${isCurrent
                ? "active bg-rose-500 text-white font-semibold border-rose-400"
                : "bg-white/5 text-zinc-300 border-white/15"
            }`;
        btn.onclick = () => {
            renderCustomImage("art-result", `res_${track.code}`);
            document.getElementById("result-codes").textContent = `[${track.code}]`;
            document.getElementById("result-title").textContent = track.roleTitle;
            document.getElementById("result-major").textContent = `เรียนได้ที่: ${track.majorFull} • School of Digital Media (SDM)`;
            document.getElementById("result-desc").innerHTML = formatSoulDialogueHTML(track.desc);
            document.getElementById("result-careers").textContent = track.careers.join(" • ");
            renderTrackExplorerTabs(track.code);
        };
        container.appendChild(btn);
    });
}

/**
 * บันทึกภาพบัตรผ่านนักเดินทาง PNG ด้วย html2canvas
 */
async function downloadTravelerPassImage() {
    const passScreen = document.getElementById("screen-pass");
    showToast("กำลังบันทึกภาพบัตรผ่านนักเดินทาง...");
    try {
        const canvas = await html2canvas(passScreen, {
            scale: 2,
            backgroundColor: "#130b22",
            useCORS: true
        });
        const link = document.createElement("a");
        link.download = `ImagineCity_Pass_${Date.now()}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
        showToast("บันทึกภาพบัตรผ่านเรียบร้อยแล้ว!");
    } catch (err) {
        showToast("ไม่สามารถสร้างภาพบัตรผ่านได้ในขณะนี้");
    }
}

/**
 * บันทึกภาพผลลัพธ์ PNG ด้วย html2canvas
 */
async function downloadResultImage() {
    const poster = document.getElementById("result-poster");
    showToast("กำลังสร้างไฟล์ภาพผลลัพธ์...");
    try {
        const canvas = await html2canvas(poster, {
            scale: 2,
            backgroundColor: "#130b22",
            useCORS: true
        });
        const link = document.createElement("a");
        link.download = `ImagineCity_${Date.now()}.png`;
        link.href = canvas.toDataURL("image/png");
        link.click();
        showToast("บันทึกภาพผลลัพธ์เรียบร้อยแล้ว!");
    } catch (err) {
        showToast("ไม่สามารถสร้างภาพได้ในขณะนี้");
    }
}

function showToast(msg) {
    const toast = document.getElementById("toast");
    document.getElementById("toast-text").textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(window._toastTimer);
    window._toastTimer = setTimeout(() => {
        toast.classList.add("hidden");
    }, 2600);
}
