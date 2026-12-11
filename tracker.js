(function () {
  "use strict";
  var cfg = window.SITE_CONFIG || {};
  var endpoint = cfg.endpoint || "";
  if (!endpoint) return;

  function sessao() {
    try {
      var id = sessionStorage.getItem("tracker_sessao");
      if (!id) {
        id = Date.now().toString(36) + "-" + Math.random().toString(36).slice(2, 10);
        sessionStorage.setItem("tracker_sessao", id);
      }
      return id;
    } catch (e) {
      return "";
    }
  }

  function dispositivo() {
    var ua = navigator.userAgent || "";
    if (/iPad|Tablet/i.test(ua)) return "tablet";
    if (/Mobi|Android|iPhone/i.test(ua)) return "celular";
    return "computador";
  }

  function enviar(acao, local, detalhe) {
    var q = new URLSearchParams(window.location.search);
    var dados = {
      site: cfg.site || "",
      nicho: cfg.nicho || "",
      acao: acao || "",
      local: local || "",
      pagina: window.location.pathname,
      titulo: document.title || "",
      origem: document.referrer || "",
      utm_source: q.get("utm_source") || "",
      utm_medium: q.get("utm_medium") || "",
      utm_campaign: q.get("utm_campaign") || "",
      utm_term: q.get("utm_term") || "",
      gclid: q.get("gclid") ? "sim" : "",
      dispositivo: dispositivo(),
      tela: window.screen ? window.screen.width + "x" + window.screen.height : "",
      idioma: navigator.language || "",
      detalhe: detalhe || "",
      sessao: sessao()
    };
    var url = endpoint + "?" + new URLSearchParams(dados).toString();
    try {
      fetch(url, { method: "GET", mode: "no-cors", keepalive: true }).catch(function () {});
    } catch (e) { /* registro é opcional; nunca bloqueia a navegação */ }
  }

  function acaoDoHref(href) {
    if (!href) return "";
    if (href.indexOf("wa.me") !== -1 || href.indexOf("api.whatsapp.com") !== -1) return "whatsapp";
    if (href.indexOf("tel:") === 0) return "ligar";
    if (href.indexOf("danielmanfrin.adv.br") !== -1) return "site-oficial";
    return "";
  }

  function localDoElemento(el) {
    if (el.closest(".barra-fixa")) return "barra-fixa";
    if (el.closest("header")) return "topo";
    if (el.closest("footer")) return "rodape";
    return "conteudo";
  }

  enviar("visualizacao", "conteudo", "");

  document.addEventListener("click", function (ev) {
    var link = ev.target.closest ? ev.target.closest("a[href]") : null;
    if (!link) return;
    var acao = acaoDoHref(link.getAttribute("href") || "");
    if (!acao) return;
    enviar(acao, localDoElemento(link), (link.textContent || "").trim().slice(0, 80));
  }, true);
})();
