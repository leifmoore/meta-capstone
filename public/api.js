// Fallback booking API for local use
// Mirrors the Coursera Capstone API shape: fetchAPI(Date) -> string[] times, submitAPI(formData) -> boolean
(function (global) {
  function seededRandom(seed) {
    var m = Math.pow(2, 35) - 31;
    var a = 185852;
    var s = seed % m;
    return function () {
      return (s = (s * a) % m) / m;
    };
  }

  function pad2(n) {
    return String(n).padStart(2, "0");
  }

  function localFetchAPI(date) {
    try {
      var result = [];
      var random = seededRandom(date.getDate());
      for (var i = 17; i <= 23; i++) {
        if (random() < 0.5) result.push(pad2(i) + ":00");
        if (random() < 0.5) result.push(pad2(i) + ":30");
      }
      return result;
    } catch (e) {
      return [
        "17:00", "17:30", "18:00", "18:30",
        "19:00", "19:30", "20:00", "20:30",
        "21:00", "21:30", "22:00", "22:30",
      ];
    }
  }

  function localSubmitAPI(/* formData */) {
    return true;
  }

  if (typeof global.fetchAPI !== "function") {
    global.fetchAPI = localFetchAPI;
  }
  if (typeof global.submitAPI !== "function") {
    global.submitAPI = localSubmitAPI;
  }
})(typeof window !== "undefined" ? window : globalThis);

