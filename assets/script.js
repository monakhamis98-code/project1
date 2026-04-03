// ============================= Task 1  ============================
const toggleImg = document.getElementById("toggleMode");
const box = document.querySelector(".dark-light-box");

toggleImg.addEventListener("click", () => {
  box.classList.toggle("light");

  if (box.classList.contains("light")) {
    toggleImg.src = "assets/images/icons/moon.svg";
  } else {
    toggleImg.src = "assets/images/icons/sun.svg";
  }
});

// ============================= Task 2  ============================
const colorButtons = document.querySelectorAll(".colors-box .color");
const themeBox = document.querySelector(".theme-box");
const themeTitle = themeBox.querySelector("h2");
const themeText = themeBox.querySelector("p");

colorButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    const color = btn.getAttribute("data-color");
    themeTitle.style.color = color;
    themeText.style.color = color;
  });
});

// ============================= Task 3  ============================
const editor = document.querySelector(".editor");

document.querySelector(".reset").onclick = () => {
  editor.innerHTML = "";
  editor.style.fontSize = "16px";
  editor.style.textAlign = "left";
  editor.style.color = "#000";
};
document.querySelector(".plus").onclick = () => {
  let size = parseInt(window.getComputedStyle(editor).fontSize);
  editor.style.fontSize = size + 2 + "px";
};
document.querySelector(".minus").onclick = () => {
  let size = parseInt(window.getComputedStyle(editor).fontSize);
  if (size > 8) editor.style.fontSize = size - 2 + "px";
};
document.querySelector(".bold").onclick = () => {
  document.execCommand("bold");
};
document.querySelector(".italic").onclick = () => {
  document.execCommand("italic");
};
document.querySelector(".left").onclick = () => {
  editor.style.textAlign = "left";
};
document.querySelector(".center").onclick = () => {
  editor.style.textAlign = "center";
};
document.querySelector(".right").onclick = () => {
  editor.style.textAlign = "right";
};
document.querySelector(".colorPick").oninput = (e) => {
  editor.style.color = e.target.value;
};

// ============================= Task 4  ============================
const accordionHeaders = document.querySelectorAll(".accordion-header");

accordionHeaders.forEach(header => {
  header.addEventListener("click", () => {
    const item = header.parentElement;

    document.querySelectorAll(".accordion-item").forEach(acc => {
      if (acc !== item) {
        acc.classList.remove("active");
        acc.querySelector(".accordion-body").style.display = "none";
      }
    });

    item.classList.toggle("active");
    const body = item.querySelector(".accordion-body");
    body.style.display = body.style.display === "block" ? "none" : "block";
  });
});

// ============================= Task 5 ============================
const thumbs = document.querySelectorAll(".thumb");
const mainProduct = document.getElementById("mainProduct");

thumbs.forEach((thumb) => {
  thumb.addEventListener("click", () => {
    mainProduct.src = thumb.src;
    thumbs.forEach(t => t.classList.remove("active"));
    thumb.classList.add("active");
  });
});