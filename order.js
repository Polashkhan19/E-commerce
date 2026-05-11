let price = 1057;

function increase(){
  let qty = document.getElementById("qty");
  qty.value = parseInt(qty.value) + 1;
  updateTotal();
}

function decrease(){
  let qty = document.getElementById("qty");
  if(qty.value > 1){
    qty.value = parseInt(qty.value) - 1;
  }
  updateTotal();
}

function updateTotal(){
  let qty = document.getElementById("qty").value;
  document.getElementById("total").innerText = price * qty;
}

let isPant = true;

function changeItem() {
  let img = document.getElementById("productImg");
  let text = document.getElementById("productText");

  if (isPant) {
    img.src = "image-shirt/shirt1.png";
    text.innerText = "mens formal shirt white";
  } else {
    img.src = "image-pant/pant10.png";
    text.innerText = "mens formal pant classic beige";
  }

  isPant = !isPant;
}