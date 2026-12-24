(function () {
  "use strict";

  var projects = {
    noctismodhelper: {
      title: "NoctisModHelper",
      category: "MINECRAFT / TOOL",
      description: "Инструмент для удобной работы с Minecraft-модами и настройками сборки. Цель проекта — собрать нужные функции в одном понятном интерфейсе и упростить управление игровым окружением.",
      tags: ["MINECRAFT", "MOD MANAGEMENT", "DESKTOP APP", "NOCTIS"],
      status: "IN DEVELOPMENT"
    },
    voidlauncher: {
      title: "Void Launcher",
      category: "DESKTOP / LAUNCHER",
      description: "Лаунчер Minecraft с собственным визуальным стилем, настройками запуска, выбором версий и загрузчиков. Проект развивается как отдельное desktop-приложение.",
      tags: ["PYTHON", "PYQT", "MINECRAFT", "DESKTOP"],
      status: "IN DEVELOPMENT"
    },
    nevora: {
      title: "NEVORA AI",
      category: "TELEGRAM / AI",
      description: "Концепция Telegram AI-бота с удобным общением с искусственным интеллектом. Задача проекта — сделать простого и доступного помощника с понятным интерфейсом.",
      tags: ["TELEGRAM", "AI", "BOT", "AUTOMATION"],
      status: "IN DEVELOPMENT"
    }
  };

  var menuToggle = document.getElementById("menuToggle");
  var mainNav = document.getElementById("mainNav");
  if (menuToggle && mainNav) {
    menuToggle.addEventListener("click", function () {
      var opened = mainNav.classList.toggle("open");
      menuToggle.setAttribute("aria-expanded", opened ? "true" : "false");
    });
    var navLinks = mainNav.getElementsByTagName("a");
    for (var n = 0; n < navLinks.length; n++) {
      navLinks[n].addEventListener("click", function () {
        mainNav.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
      });
    }
  }

  var modal = document.getElementById("projectModal");
  var modalTitle = document.getElementById("modalTitle");
  var modalDescription = document.getElementById("modalDescription");
  var modalCategory = document.getElementById("modalCategory");
  var modalStatus = document.getElementById("modalStatus");
  var modalTags = document.getElementById("modalTags");
  var lastFocused = null;

  function closeModal() {
    if (!modal) return;
    modal.classList.remove("open");
    modal.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
    if (lastFocused && lastFocused.focus) lastFocused.focus();
  }

  function openModal(key, trigger) {
    var project = projects[key];
    if (!project || !modal) return;
    lastFocused = trigger;
    modalTitle.textContent = project.title;
    modalDescription.textContent = project.description;
    modalCategory.textContent = project.category;
    modalStatus.textContent = project.status;
    modalTags.innerHTML = "";
    for (var i = 0; i < project.tags.length; i++) {
      var tag = document.createElement("span");
      tag.textContent = project.tags[i];
      modalTags.appendChild(tag);
    }
    modal.classList.add("open");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
    var closeButton = modal.querySelector(".modal-close");
    if (closeButton) closeButton.focus();
  }

  var projectCards = document.querySelectorAll("[data-project]");
  for (var p = 0; p < projectCards.length; p++) {
    projectCards[p].addEventListener("click", function () {
      openModal(this.getAttribute("data-project"), this);
    });
  }

  if (modal) {
    var closeTargets = modal.querySelectorAll("[data-close-modal]");
    for (var c = 0; c < closeTargets.length; c++) {
      closeTargets[c].addEventListener("click", closeModal);
    }
  }
  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && modal && modal.classList.contains("open")) closeModal();
  });

  var form = document.getElementById("contactForm");
  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();
      var name = document.getElementById("contactName").value.replace(/^\s+|\s+$/g, "");
      var reply = document.getElementById("contactReply").value.replace(/^\s+|\s+$/g, "");
      var type = document.getElementById("contactType").value;
      var message = document.getElementById("contactMessage").value.replace(/^\s+|\s+$/g, "");
      if (!name || !reply || !message) {
        alert("Заполни все обязательные поля.");
        return;
      }
      var text = "Заявка в NOCTIS STUDIO%0A%0A" +
        "Имя: " + encodeURIComponent(name) + "%0A" +
        "Контакт: " + encodeURIComponent(reply) + "%0A" +
        "Тип проекта: " + encodeURIComponent(type) + "%0A%0A" +
        "Описание: " + encodeURIComponent(message);
      window.open("https://t.me/FROSSTYKS?text=" + text, "_blank");
    });
  }
}());
