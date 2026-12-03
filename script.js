// 津フォーブルⅢ 月極駐車場 LP
// 依存ライブラリなし。ギャラリー拡大表示 + CTAクリックのGA4イベント送信のみ。

(function () {
  "use strict";

  // ==========================================================
  // ▼ キャンペーン残り台数の更新はここだけでOK ▼
  // 先着10台キャンペーンの残り台数が減ったら、この数字だけ書き換えてください。
  // 例: 10 → 8 → 5
  // ページ内の「現在 残り○台」表示（ファーストビュー・キャンペーンセクション）に
  // 自動で反映されます。
  var REMAINING_SLOTS = 8;
  // ▲ ここまで ▲
  // ==========================================================
  document.querySelectorAll("[data-remaining-slots]").forEach(function (el) {
    el.textContent = REMAINING_SLOTS;
  });

  /* ---- ギャラリー画像の拡大表示 ---- */
  var lightbox = document.getElementById("lightbox");
  var lightboxImg = document.getElementById("lightboxImg");
  var lightboxClose = document.getElementById("lightboxClose");

  document.querySelectorAll(".gallery-item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      var full = btn.getAttribute("data-full");
      var alt = btn.querySelector("img").getAttribute("alt");
      lightboxImg.src = full;
      lightboxImg.alt = alt;
      lightbox.hidden = false;
    });
  });

  function closeLightbox() {
    lightbox.hidden = true;
    lightboxImg.src = "";
  }
  if (lightboxClose) lightboxClose.addEventListener("click", closeLightbox);
  if (lightbox) {
    lightbox.addEventListener("click", function (e) {
      if (e.target === lightbox) closeLightbox();
    });
  }
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape") closeLightbox();
  });

  /* ---- 電話CTAクリックをGA4に送信（gtag未導入・未読み込み時も電話リンクは通常どおり動作） ---- */
  document.querySelectorAll('a[data-cta][href^="tel:"]').forEach(function (link) {
    link.addEventListener("click", function () {
      if (typeof window.gtag === "function") {
        window.gtag("event", "phone_click", {
          cta_location: link.getAttribute("data-cta"), // hero / campaign / footer / sticky など押された場所
          phone_number: link.getAttribute("href").replace("tel:", ""),
        });
      }
    });
  });

  /* ---- Googleマップのクリックを電話とは別に計測 ---- */
  document.querySelectorAll('a[data-cta="map"]').forEach(function (link) {
    link.addEventListener("click", function () {
      if (typeof window.gtag === "function") {
        window.gtag("event", "map_click", { cta_location: "map" });
      }
    });
  });

  /* ---- 時間貸し予約リンクのクリックをGA4に送信（リンク自体はgtagの有無に関係なく動作） ---- */
  document.querySelectorAll("a[data-booking]").forEach(function (link) {
    link.addEventListener("click", function () {
      if (typeof window.gtag === "function") {
        window.gtag("event", "booking_click", {
          booking_site: link.getAttribute("data-booking"), // akippa / tokup
        });
      }
    });
  });
})();
