{
    let img_1 = document.querySelectorAll(".prdtc_img img")[0];
    let img_2 = document.querySelectorAll(".prdtc_img img")[1];
    let img_3 = document.querySelectorAll(".prdtc_img img")[2];
    let img_4 = document.querySelectorAll(".prdtc_img img")[3];
    let text_1 = document.querySelectorAll(".font .name")[0];
    let text_2 = document.querySelectorAll(".font .name")[1];
    let text_3 = document.querySelectorAll(".font .name")[2];
    let text_4 = document.querySelectorAll(".font .name")[3];
    let price_1 = document.querySelectorAll(".font .price")[0];
    let price_2 = document.querySelectorAll(".font .price")[1];
    let price_3 = document.querySelectorAll(".font .price")[2];
    let price_4 = document.querySelectorAll(".font .price")[3];
    let a_1 = document.querySelectorAll(".prdtc_img a")[0];
    let a_2 = document.querySelectorAll(".prdtc_img a")[1];
    let a_3 = document.querySelectorAll(".prdtc_img a")[2];
    let a_4 = document.querySelectorAll(".prdtc_img a")[3];



    function crop_tops() {
        img_1.src = "./assets/crop1.png";
        img_2.src = "./assets/crop2.png";
        img_3.src = "./assets/crop10.png";
        img_4.src = "./assets/crop4.png";
        text_1.innerHTML = "Female Crop Top"
        text_2.innerHTML = "Female Crop Top"
        text_3.innerHTML = "Female Crop Top"
        text_4.innerHTML = "Female Crop Top"
        price_1.innerHTML = "Rs. 499";
        price_2.innerHTML = "Rs. 499";
        price_3.innerHTML = "Rs. 499";
        price_4.innerHTML = "Rs. 499";
        a_1.href = "https://thezormiastyle.blinkstore.in/product/BPD-5B0C-052A-4A04";
        a_2.href = "https://thezormiastyle.blinkstore.in/product/BPD-5E90-C697-4F4E";
        a_3.href = "https://thezormiastyle.blinkstore.in/product/BPD-EADC-EEBC-484C";
        a_4.href = "https://thezormiastyle.blinkstore.in/product/BPD-9108-2E3C-4AD3"
    }

    function t_shirt() {
        img_1.src = "./assets/prt4.png";
        img_2.src = "./assets/prt3.png";
        img_3.src = "./assets/prt2.png";
        img_4.src = "./assets/prt.1.png";
        text_1.innerHTML = "Unisex Round Neck Half Sleeve"
        text_2.innerHTML = "Unisex Round Neck Half Sleeve"
        text_3.innerHTML = "Unisex Round Neck Half Sleeve"
        text_4.innerHTML = "Unisex Round Neck Half Sleeve"
        price_1.innerHTML = "Rs. 599";
        price_2.innerHTML = "Rs. 599";
        price_3.innerHTML = "Rs. 599";
        price_4.innerHTML = "Rs. 599";
    }

    function hoodies() {
        img_1.src = "./assets/hod.png";
        img_2.src = "./assets/hod6.png";
        img_3.src = "./assets/hod4.png";
        img_4.src = "./assets/hod3.png";
        text_1.innerHTML = "Kids hoodies"
        text_2.innerHTML = "Unisex hoodies"
        text_3.innerHTML = "Unisex SweatShirt"
        text_4.innerHTML = "Kids Hoodie"
        price_1.innerHTML = "Rs. 649";
        price_2.innerHTML = "Rs. 1049";
        price_3.innerHTML = "Rs. 1048";
        price_4.innerHTML = "Rs. 649";
        a_1.href = "https://thezormiastyle.blinkstore.in/product/BPD-6A8E-47A7-4CF5";
        a_2.href = "https://thezormiastyle.blinkstore.in/product/BPD-DD88-7BA6-4DE7";
        a_3.href = "https://thezormiastyle.blinkstore.in/product/BPD-EADC-EEBC-484C";
        a_4.href = "https://thezormiastyle.blinkstore.in/product/BPD-9108-2E3C-4AD3"
    }
}
//function for changing the product list