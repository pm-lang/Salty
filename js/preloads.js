
    (function() {
      var cdnOrigin = "https://cdn.shopify.com";
      var scripts = ["/cdn/shopifycloud/checkout-web/assets/c1/polyfills.TiXrO7Ka.js","/cdn/shopifycloud/checkout-web/assets/c1/app.D93Kh_Yg.js","/cdn/shopifycloud/checkout-web/assets/c1/en.DN698FDf.js","/cdn/shopifycloud/checkout-web/assets/c1/page-OnePage.Ceb2xsgh.js","/cdn/shopifycloud/checkout-web/assets/c1/DeliveryMethodSelectorSection.be802V9H.js","/cdn/shopifycloud/checkout-web/assets/c1/useEditorShopPayNavigation.BVFv5ibi.js","/cdn/shopifycloud/checkout-web/assets/c1/VaultedPayment.Bi3RVdWk.js","/cdn/shopifycloud/checkout-web/assets/c1/LocalizationExtensionField.DUdhCd0P.js","/cdn/shopifycloud/checkout-web/assets/c1/ShopPayOptInDisclaimer.n_4IOw6O.js","/cdn/shopifycloud/checkout-web/assets/c1/SeparatePaymentsNotice.CJveJJEL.js","/cdn/shopifycloud/checkout-web/assets/c1/ShipmentBreakdown.BX_wPZZS.js","/cdn/shopifycloud/checkout-web/assets/c1/MerchandiseModal.BXz0qVL9.js","/cdn/shopifycloud/checkout-web/assets/c1/StackedMerchandisePreview.B0n_vaNB.js","/cdn/shopifycloud/checkout-web/assets/c1/component-ShopPayVerificationSwitch.Dh5luAbs.js","/cdn/shopifycloud/checkout-web/assets/c1/useSubscribeMessenger.Q5fK4Cv1.js","/cdn/shopifycloud/checkout-web/assets/c1/index.CLg7fJ2F.js","/cdn/shopifycloud/checkout-web/assets/c1/PayButtonSection.C8Vx2twg.js"];
      var styles = ["/cdn/shopifycloud/checkout-web/assets/c1/assets/app.DxIYCz1z.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/OnePage.PMX4OSBO.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/DeliveryMethodSelectorSection.BvrdqG-K.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/useEditorShopPayNavigation.CBpWLJzT.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/VaultedPayment.OxMVm7u-.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/StackedMerchandisePreview.CKAakmU8.css","/cdn/shopifycloud/checkout-web/assets/c1/assets/ShopPayVerificationSwitch.DW7NMDXG.css"];
      var fontPreconnectUrls = [];
      var fontPrefetchUrls = [];
      var imgPrefetchUrls = ["https://cdn.shopify.com/s/files/1/0644/2457/5191/files/Salty_Horizontal_Logo_59071b07-df7c-416c-b841-fcb13f929180_x320.png?v=1678948008"];

      function preconnect(url, callback) {
        var link = document.createElement('link');
        link.rel = 'dns-prefetch preconnect';
        link.href = url;
        link.crossOrigin = '';
        link.onload = link.onerror = callback;
        document.head.appendChild(link);
      }

      function preconnectAssets() {
        var resources = [cdnOrigin].concat(fontPreconnectUrls);
        var index = 0;
        (function next() {
          var res = resources[index++];
          if (res) preconnect(res, next);
        })();
      }

      function prefetch(url, as, callback) {
        var link = document.createElement('link');
        if (link.relList.supports('prefetch')) {
          link.rel = 'prefetch';
          link.fetchPriority = 'low';
          link.as = as;
          if (as === 'font') link.type = 'font/woff2';
          link.href = url;
          link.crossOrigin = '';
          link.onload = link.onerror = callback;
          document.head.appendChild(link);
        } else {
          var xhr = new XMLHttpRequest();
          xhr.open('GET', url, true);
          xhr.onloadend = callback;
          xhr.send();
        }
      }

      function prefetchAssets() {
        var resources = [].concat(
          scripts.map(function(url) { return [url, 'script']; }),
          styles.map(function(url) { return [url, 'style']; }),
          fontPrefetchUrls.map(function(url) { return [url, 'font']; }),
          imgPrefetchUrls.map(function(url) { return [url, 'image']; })
        );
        var index = 0;
        function run() {
          var res = resources[index++];
          if (res) prefetch(res[0], res[1], next);
        }
        var next = (self.requestIdleCallback || setTimeout).bind(self, run);
        next();
      }

      function onLoaded() {
        try {
          if (parseFloat(navigator.connection.effectiveType) > 2 && !navigator.connection.saveData) {
            preconnectAssets();
            prefetchAssets();
          }
        } catch (e) {}
      }

      if (document.readyState === 'complete') {
        onLoaded();
      } else {
        addEventListener('load', onLoaded);
      }
    })();
  