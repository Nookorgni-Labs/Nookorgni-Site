(function () {
  "use strict";

  var status = document.getElementById("download-status");
  var links = document.querySelectorAll("#hero-download, #download-button");

  // Show that the download started, then restore the buttons.
  Array.prototype.forEach.call(links, function (link) {
    var label = link.textContent;
    link.addEventListener("click", function () {
      link.setAttribute("data-state", "loading");
      link.textContent = "Starting download";
      if (status) {
        status.textContent = "Your download is starting. When it finishes, open " + (link.getAttribute("data-file") || "the file") + " from your Downloads folder.";
      }
      window.setTimeout(function () {
        link.removeAttribute("data-state");
        link.textContent = label;
      }, 4000);
    });
  });

  // Copy the checksum. The button stays hidden if the browser cannot copy.
  var copy = document.getElementById("copy-checksum");
  var hash = document.getElementById("checksum");
  if (copy && hash && navigator.clipboard && navigator.clipboard.writeText) {
    copy.hidden = false;
    copy.addEventListener("click", function () {
      navigator.clipboard.writeText(hash.textContent.trim()).then(
        function () {
          copy.textContent = "Copied";
          window.setTimeout(function () { copy.textContent = "Copy"; }, 2000);
        },
        function () {
          copy.textContent = "Select the text to copy";
          window.setTimeout(function () { copy.textContent = "Copy"; }, 3000);
        }
      );
    });
  }
})();
