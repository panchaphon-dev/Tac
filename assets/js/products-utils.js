const COLLECTION_NAME = 'products';
const STORAGE_KEYS = {
    PRODUCTS_DB: 'db_products'
};

let productListeners = [];

function getProductsDB() {
    const productsRaw = localStorage.getItem(STORAGE_KEYS.PRODUCTS_DB);
    return productsRaw ? JSON.parse(productsRaw) : [];
}

function saveProductsDB(products) {
    localStorage.setItem(STORAGE_KEYS.PRODUCTS_DB, JSON.stringify(products));
    notifyProductListeners();
}

function notifyProductListeners() {
    const products = getProductsDB();
    productListeners.forEach(listener => listener(products));
}

function initProductListener(onUpdate) {
    let products = getProductsDB();

    // Seed if empty
    if (products.length === 0) {
        // We can't await here easily in this sync-ish listener setup, 
        // but restoring default products is fast enough.
        console.log("Seeding default products...");
        products = DEFAULT_PRODUCTS.map(p => ({
            ...p,
            id: 'prod-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
            createdAt: new Date().toISOString()
        }));
        saveProductsDB(products);
    }

    // Call immediately
    onUpdate(products);

    // Subscribe
    productListeners.push(onUpdate);

    // Return unsubscribe
    return () => {
        productListeners = productListeners.filter(l => l !== onUpdate);
    };
}

async function saveProduct(product) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    try {
        let products = getProductsDB();

        if (product.id) {
            // Update existing
            const index = products.findIndex(p => p.id === product.id);
            if (index !== -1) {
                products[index] = { ...products[index], ...product };
                console.log("Product updated");
            } else {
                // If ID exists but not in DB (shouldn't happen), treat as error or new?
                // Let's add it as new if not found, or just throw.
                throw new Error("Product not found");
            }
        } else {
            // Add new
            const newProduct = {
                ...product,
                id: 'prod-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
                price: Number(product.price),
                createdAt: new Date().toISOString()
            };
            products.push(newProduct);
            console.log("Product added");
        }

        saveProductsDB(products);

    } catch (e) {
        console.error("Error saving product: ", e);
        alert("เกิดข้อผิดพลาดในการบันทึกข้อมูล: " + e.message);
    }
}

async function deleteProduct(id) {
    // Simulate network delay
    await new Promise(resolve => setTimeout(resolve, 500));

    try {
        let products = getProductsDB();
        const initialLength = products.length;
        products = products.filter(p => p.id !== id);

        if (products.length !== initialLength) {
            saveProductsDB(products);
            console.log("Product deleted");
        }
    } catch (e) {
        console.error("Error deleting product: ", e);
        alert("เกิดข้อผิดพลาดในการลบข้อมูล: " + e.message);
    }
}

const DEFAULT_PRODUCTS = [
    {
        name: "M4A1 Carbine Custom",
        category: "rifle",
        price: 12500,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuDN7W8y5H-gIlk2qJHfDDyCHyTEPlgaNWuJkoMSCW1eS1mJhQ4co3I-DDaW4Lwgqc3zmm0V3sahO0r37KXiciJqiM00Df3b4LlplmIdqtrrgqPErpLJdbSy01E2z1vcQ6gD_NbNf0yQpvFw7PUzqN2llb8y937gacQ-HSjZ9sWchHa-TBgHFGhtIXv9LXgI6PWCdp9ahun54FKgJU21opURRoZm-rdgH5ASdO7BR0Nwar6QFQTLImwDYNETI8P2XHuPq5JKPdbu-WI",
        desc: "M4A1 Carbine Custom รุ่นปรับแต่งพิเศษ มาพร้อมระบบ Gas Blowback ให้แรงถีบที่สมจริงสะใจ บอดี้โลหะ Full Metal ทั้งกระบอก แข็งแรงทนทาน ชุดหน้า RIS สำหรับติดอุปกรณ์เสริมได้จุกๆ ภายในอัปเกรดท่อรีด 6.03mm และยางฮอปแต่ง เพิ่มความแม่นยำและระยะยิงหวังผล 40-50 เมตร เหมาะสำหรับลงสนามและสายสะสม"
    },
    {
        name: "HK416 A5 Tactical",
        category: "rifle",
        price: 15900,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuAx4idU_fpsQbPXCYNlfG8oYbHbxh18Wr66EfGyI2JQ5iSsMPAS9y0D9pRv94JLSXxwdpH9t-Im9jeNk_eUvwHkwdsk7yil5YS-VIU6sMyXgPOCWy3Y1MiytKX3QfaeN89i1vtwEMxxlIUkZOCnQGaXEPfyryCEHguQH5_dCyXcA5gCZNSS1FKujA2n2HzTE4ZpKdlzsIQdKHEo-YnMLsTc7ReoZx3g3q2FwB1IAWJ8RImomQtWfer4w_RnW6hmt8qvJfkn1FTBzoI",
        desc: "HK416 A5 Tactical สุดยอดไรเฟิลจู่โจมระบบไฟฟ้า (AEG) งานลิขสิทธิ์แท้จาก VFC สวยงามทุกจุด มาร์คกิ้งครบ เกียร์บ็อกซ์ V2 อัปเกรดภายในจากโรงงาน มอเตอร์ High Torque ให้เรทลูกจัดจ้านต่อเนื่อง พานท้าย slim line ปรับระดับได้ รองรับแบตเตอรี่ Li-Po ความทนทานสูง พร้อมลุยทุกสถานการณ์"
    },
    {
        name: "Kar98k Real Wood",
        category: "rifle",
        price: 8900,
        image: "https://lh3.googleusercontent.com/aida-public/AB6AXuCH3Cz6hQlukTGqHZ5KMoIfZS9sewJgZv3vomLJF017U-rLVqfGCMWgaqTf2Oa1xsO7i_mm4A1uWDSc3O0CnQJb4PvT1PUQAaNhnGYM0ASYeQoiivUAQtBEde5rj45qRdOBa9ZoyxG7SSj_-3gVPwgTRu1ibPNC5NCshBlVOZeHfTJXY7b6DkXvMxFjnXSN2zFhvXWuJyltUXHQGORuLCY9tIswufDMIATUOiPEpWGwozZElQgC6C8EslsGCKQO84_WW9dFRiIRXnw",
        desc: "Kar98k Real Wood ปืนสไนเปอร์ไรเฟิลในตำนานสงครามโลก ระบบอัดลมสปริงชักยิงทีละนัด (Spring Powered) จุดเด่นคือบอดี้ไม้แท้สวยงามคลาสสิก ให้สัมผัสที่ยอดเยี่ยม โลหะจริงทุกส่วน ความแรง 450+ FPS แม่นยำสูงด้วยท่อรีดยาว เหมาะสำหรับสายสะสมหรือลงสนามในบทบาท Sniper ที่ต้องการความเงียบและเฉียบขาด"
    },
    {
        name: "Glock 17 Gen 4",
        category: "pistol",
        price: 4500,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_u2lGDtxQGcxrYJcCPKFnqO-lXzZgX_XqAg&s",
        desc: "Glock 17 Gen 4 ปืนสั้นยอดนิยมตลอดกาล ระบบ Gas Blowback สไลด์โลหะยิงลายร่องลึกสมจริง เฟรมล่างโพลิเมอร์เหนียวพิเศษ กริปมือเปลี่ยน Backstrap ได้ ตัวปืนถอดประกอบได้เหมือนของจริง แม็กกาซีนบรรจุ 24 นัด ระบบ Hop-up ปรับได้ ให้ความแม่นยำดีเยี่ยม เป็นปืนสำรองที่ไว้ใจได้เสมอในสนาม"
    },
    {
        name: "Beretta M9A3",
        category: "pistol",
        price: 5200,
        image: "https://www.umarex.com/fileadmin/products/media/2.6460/2.6460_Beretta_M9_A3_FDE_li.jpg",
        desc: "Beretta M9A3 สีทราย FDE สวยงามโดดเด่น ถอดแบบจากปืนพกประจำกายกองทัพสหรัฐฯ รุ่นใหม่ ระบบ Co2 ให้แรงถีบที่หนักหน่วงสะใจ เสียงดังเร้าใจ ท่อนอกมีเกลียวสำหรับติดตั้งท่อเก็บเสียงได้ (Silencer Ready) กริปมือบางจับถนัดกว่ารุ่นเดิม รางล่าง Picatinny สำหรับติดไฟฉายหรือเลเซอร์ พร้อมรบทุกสมรภูมิ"
    },
    {
        name: "Red Dot Sight",
        category: "gear",
        price: 1200,
        image: "https://m.media-amazon.com/images/I/61+yV+k-lAL._AC_UF1000,1000_QL80_.jpg",
        desc: "Red Dot Sight กล้องช่วยเล็งคุณภาพสูง หน้าเลนส์เคลือบสารตัดแสงสะท้อน เลือกปรับจุดเล็งได้ทั้งสีแดงและสีเขียว ปรับความสว่างได้ 5 ระดับ รองรับราง 20mm มาตรฐาน ทนแรงรีคอยล์ได้ดี ช่วยให้จับเป้าหมายได้รวดเร็วและแม่นยำขึ้นอย่างเห็นได้ชัด เหมาะสำหรับปืนยาวและปืนสั้น SMG ทุกรุ่น"
    },
    {
        name: "Green Gas (แรงดันสูง)",
        category: "gear",
        price: 350,
        image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQj7xXVz3G_yQG8wW-G8GzG_yQG8wW-G8GzG&s",
        desc: "Green Gas (แรงดันสูง) สูตรพิเศษผสมซิลิโคนออยล์คุณภาพสูง ช่วยหล่อลื่นและรักษาโอริงภายในแม็กกาซีนและตัวปืนขณะใช้งาน เพิ่มความแรงและความเสถียรของความเร็วลูกกระสุน (FPS) ใช้งานได้ดีในอุณหภูมิปกติ บรรจุกระป๋องใหญ่สุดคุ้ม ใช้ได้ยาวนาน ปลอดภัยต่อผู้ใช้งานและอุปกรณ์"
    },
    {
        name: "กระสุน BB 0.25g",
        category: "gear",
        price: 280,
        image: "https://mp1st.com/wp-content/uploads/2020/05/Call-of-Duty-Warzone-Ammo.jpg",
        desc: "ลูกกระสุน BB เกรดพรีเมียม น้ำหนัก 0.25g ผลิตจากวัสดุคุณภาพสูง ขัดมันผิวเงาวาว เคลือบสารหล่อลื่นพิเศษ ไร้รอยต่อ ลดโอกาสลูกติดขัดในท่อ ถุงใหญ่บรรจุ 3,000 นัด เหมาะสำหรับปืนที่ต้องการความแม่นยำสูงและระยะหวังผลไกล ทั้งปืนไฟฟ้าและปืนแก๊ส ผ่านมาตรฐานการแข่งขันระดับสากล"
    }
];

async function restoreDefaultProducts() {
    try {
        console.log("Restoring default products...");
        const products = DEFAULT_PRODUCTS.map(p => ({
            ...p,
            id: 'prod-' + Date.now() + '-' + Math.random().toString(36).substr(2, 9),
            createdAt: new Date().toISOString()
        }));
        saveProductsDB(products);
        return true;
    } catch (error) {
        console.error("Error restoring products:", error);
        throw error;
    }
}

export { initProductListener, saveProduct, deleteProduct, restoreDefaultProducts };

// Attach to window for legacy scripts (wrapper)
window.productSystem = {
    initProductListener,
    saveProduct,
    deleteProduct
};

