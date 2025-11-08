const slider = document.querySelector('.slider');
const toggle = document.querySelector('.slider__toggle');
const progress = document.querySelector('.slider__progress');

const valueDep = document.getElementById('slider-dep');
const valueFS = document.getElementById('slider-FS');
const valueBonus = document.getElementById('slider-bonus');

const positions = [
  {
    percent: 33.33,
    dep: "500 – 1000",
    fs: 30,
    bonus: 100
  },
  {
    percent: 66.66,
    dep: "1000 – 5000",
    fs: 50,
    bonus: 125
  },
  {
    percent: 100,
    dep: "5000+",
    fs: 100,
    bonus: 150
  }
];

let currentIndex = 0;

function animateValue(el, start, end, duration, suffix = "") {
  const range = end - start;
  const startTime = performance.now();

  function step(currentTime) {
    const progress = Math.min((currentTime - startTime) / duration, 1);
    const value = Math.round(start + range * progress);
    el.textContent = value + suffix;
    if (progress < 1) requestAnimationFrame(step);
  }

  requestAnimationFrame(step);
}

function setPosition(index) {
  const pos = positions[index];
  toggle.style.left = pos.percent + "%";
  progress.style.width = pos.percent + "%";

  valueDep.textContent = pos.dep;

  animateValue(valueFS, Number(valueFS.textContent) || 0, pos.fs, 400);
  animateValue(valueBonus, parseInt(valueBonus.textContent) || 0, pos.bonus, 400);

  currentIndex = index;
}

setPosition(currentIndex);

slider.addEventListener('click', () => {
  currentIndex = (currentIndex + 1) % positions.length;
  setPosition(currentIndex);
});

  const defaultPlaceholder = "Enter your phone number";
  const bdPlaceholder = "+880 XXXX XXXXXX";

  $("#phone").on("focus", function () {
    $(this).mask("+880 0000 000000");
    $(this).attr("placeholder", bdPlaceholder);
  });

  $("#phone").on("blur", function () {
    if (!$(this).val()) {
      $(this).unmask();
      $(this).attr("placeholder", defaultPlaceholder);
    }
  });

  $(".callbackForm").on("submit", function (e) {
    e.preventDefault();

    const phone = $("#phone").val().trim();

    if (!phone) {
      alert("Введите номер телефона!");
      return;
    }

    const formData = new FormData();
    formData.append("phone", phone);
    formData.append("player_id", "undefined");
    formData.append("name", "landing");
    formData.append("brand", "landing");

$.ajax({
  url: "#",
  type: "POST",
  headers: {
    "X-Auth-Token": "s2223asd2d3as23d23asdasd",
  },
  data: formData,
  processData: false,
  contentType: false,
  success: function (res) {
    console.log("✅ Success:", res);
  },
  error: function (err) {
    alert("Error, reload page and try again!");
  }
});
  });


const images = document.querySelectorAll('img');
  images.forEach(item => {
  item.setAttribute('draggable', false);
});