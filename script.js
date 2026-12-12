// =========================================================================
// PLACEHOLDER FARE VARIABLES (approximate, verify from the official fare chart)
// =========================================================================

// Maximum km limits for local train fare slabs (approximate, verify from official fare chart)
var localSlab1Km = 10;
var localSlab2Km = 25;
var localSlab3Km = 45;

// 2nd Class local train fares in Rupees (approximate, verify from official fare chart)
var secondFare1 = 5;
var secondFare2 = 10;
var secondFare3 = 15;
var secondFare4 = 20;

// 1st Class local train fares in Rupees (approximate, verify from official fare chart)
var firstFare1 = 25;
var firstFare2 = 50;
var firstFare3 = 75;
var firstFare4 = 100;

// AC Local train fares in Rupees (approximate, verify from official fare chart)
var acFare1 = 35;
var acFare2 = 65;
var acFare3 = 95;
var acFare4 = 125;

// Mumbai Metro Line 1 slab limits and fares in Rupees (approximate, verify from official fare chart)
var metroSlab1Km = 2;
var metroSlab2Km = 5;
var metroSlab3Km = 8;
var metroFare1 = 10;
var metroFare2 = 20;
var metroFare3 = 30;
var metroFare4 = 40;

// =========================================================================
// PLACEHOLDER TIME VARIABLES (approximate, verify from official timetables)
// =========================================================================

// Approximate travel minutes per km for each train type
var fastMinPerKm = 1.2;
var slowMinPerKm = 1.6;
var acMinPerKm = 1.3;
var metroMinPerKm = 1.8;

// Approximate waiting time in minutes during Peak hours
var fastPeakWait = 5;
var slowPeakWait = 4;
var acPeakWait = 15;
var metroPeakWait = 4;

// Approximate waiting time in minutes during Off-peak hours
var fastOffPeakWait = 10;
var slowOffPeakWait = 8;
var acOffPeakWait = 25;
var metroOffPeakWait = 8;

// Approximate fixed time in minutes to walk and change lines at an interchange
var interchangeChangeTime = 8;

// =========================================================================
// PARALLEL ARRAYS FOR STATIONS (all lines listed in official order, no duplicates)
// =========================================================================

// List of all supported station names across suburban rail and operational metro lines
var stationNames = [
  // Western Line (29 stations)
  "Churchgate", "Marine Lines", "Charni Road", "Grant Road", "Mumbai Central",
  "Mahalaxmi", "Lower Parel", "Prabhadevi", "Dadar", "Matunga Road",
  "Mahim", "Bandra", "Khar Road", "Santacruz", "Vile Parle",
  "Andheri", "Jogeshwari", "Ram Mandir", "Goregaon", "Malad",
  "Kandivali", "Borivali", "Dahisar", "Mira Road", "Bhayandar",
  "Naigaon", "Vasai Road", "Nalla Sopara", "Virar",

  // Central Line: CSMT to Kasara and Karjat/Khopoli (50 unique stations)
  "CSMT", "Masjid", "Sandhurst Road", "Byculla", "Chinchpokli",
  "Currey Road", "Parel", "Matunga", "Sion", "Kurla",
  "Vidyavihar", "Ghatkopar", "Vikhroli", "Kanjurmarg", "Bhandup",
  "Nahur", "Mulund", "Thane", "Kalva", "Mumbra",
  "Diva", "Kopar", "Dombivli", "Thakurli", "Kalyan",
  "Shahad", "Ambivli", "Titwala", "Khadavli", "Vasind",
  "Asangaon", "Atgaon", "Thansit", "Khardi", "Umbermali",
  "Kasara",
  "Vithalwadi", "Ulhasnagar", "Ambarnath", "Badlapur", "Vangani",
  "Shelu", "Neral", "Bhivpuri Road", "Karjat", "Palasdhari",
  "Kelavli", "Dolavli", "Lowjee", "Khopoli",

  // Harbour Line: CSMT to Panvel and Goregaon (22 unique stations)
  "Dockyard Road", "Reay Road", "Cotton Green", "Sewri", "Wadala Road",
  "Kings Circle", "GTB Nagar", "Chunabhatti", "Tilak Nagar", "Chembur",
  "Govandi", "Mankhurd", "Vashi", "Sanpada", "Juinagar",
  "Nerul", "Seawoods-Darave", "CBD Belapur", "Kharghar", "Mansarovar",
  "Khandeshwar", "Panvel",

  // Trans-Harbour Line: Thane to Vashi/Nerul/Panvel (6 unique stations)
  "Dighe", "Airoli", "Rabale", "Ghansoli", "Kopar Khairane",
  "Turbhe",

  // Nerul/Belapur to Kharkopar Line (3 unique stations)
  "Targhar", "Bamandongri", "Kharkopar",

  // Metro Line 1: Versova to Ghatkopar (10 unique stations)
  "Versova", "D.N. Nagar", "Azad Nagar", "Western Express Highway", "Chakala (J.B. Nagar)",
  "Airport Road", "Marol Naka", "Saki Naka", "Asalpha", "Jagruti Nagar",

  // Metro Line 2A: Dahisar East to Andheri West (17 unique stations)
  "Dahisar East", "Anand Nagar", "Kandarpada", "Mandapeshwar", "Eksar",
  "Borivali West", "Shimpoli", "Kandivali West", "Dahanukarwadi", "Valnai",
  "Malad West", "Lower Malad", "Bangur Nagar", "Goregaon West", "Oshiwara",
  "Lower Oshiwara", "Andheri West",

  // Metro Line 7: Dahisar East to Gundavali (13 unique stations)
  "Ovaripada", "Rashtriya Udyan", "Devipada", "Magathane", "Poisar",
  "Akurli", "Kurar", "Dindoshi", "Aarey", "Goregaon East",
  "Jogeshwari East", "Mogra", "Gundavali",

  // Metro Line 3 (Aqua Line): Cuffe Parade to Aarey JVLR (19 unique stations)
  "Cuffe Parade", "Vidhan Bhavan", "Hutatma Chowk", "Kalbadevi", "Girgaon",
  "Science Museum", "Acharya Atre Chowk", "Worli", "Siddhivinayak", "Shitala Devi Mandir",
  "Dharavi", "BKC", "Bandra Colony", "CSMI Airport T1", "Sahar Road",
  "CSMI Airport T2", "MIDC Andheri", "SEEPZ", "Aarey JVLR",

  // Metro Line 2B (Phase 1): Mandale to Chembur (4 unique stations)
  "Mandale", "Deonar", "Shivaji Chowk", "Diamond Garden",

  // Metro Line 9 (Phase 1): Dahisar East to Kashigaon (3 unique stations)
  "Pandurang Wadi", "Miragaon", "Kashigaon"
];

// Matching line name for each station at the same index
var stationLines = [
  // Western Line (29)
  "Western Line", "Western Line", "Western Line", "Western Line", "Western Line",
  "Western Line", "Western Line", "Western Line", "Western Line", "Western Line",
  "Western Line", "Western Line", "Western Line", "Western Line", "Western Line",
  "Western Line", "Western Line", "Western Line", "Western Line", "Western Line",
  "Western Line", "Western Line", "Western Line", "Western Line", "Western Line",
  "Western Line", "Western Line", "Western Line", "Western Line",

  // Central Line (50)
  "Central Line", "Central Line", "Central Line", "Central Line", "Central Line",
  "Central Line", "Central Line", "Central Line", "Central Line", "Central Line",
  "Central Line", "Central Line", "Central Line", "Central Line", "Central Line",
  "Central Line", "Central Line", "Central Line", "Central Line", "Central Line",
  "Central Line", "Central Line", "Central Line", "Central Line", "Central Line",
  "Central Line", "Central Line", "Central Line", "Central Line", "Central Line",
  "Central Line", "Central Line", "Central Line", "Central Line", "Central Line",
  "Central Line",
  "Central Line", "Central Line", "Central Line", "Central Line", "Central Line",
  "Central Line", "Central Line", "Central Line", "Central Line", "Central Line",
  "Central Line", "Central Line", "Central Line", "Central Line",

  // Harbour Line (22)
  "Harbour Line", "Harbour Line", "Harbour Line", "Harbour Line", "Harbour Line",
  "Harbour Line", "Harbour Line", "Harbour Line", "Harbour Line", "Harbour Line",
  "Harbour Line", "Harbour Line", "Harbour Line", "Harbour Line", "Harbour Line",
  "Harbour Line", "Harbour Line", "Harbour Line", "Harbour Line", "Harbour Line",
  "Harbour Line", "Harbour Line",

  // Trans-Harbour Line (6)
  "Trans-Harbour Line", "Trans-Harbour Line", "Trans-Harbour Line", "Trans-Harbour Line", "Trans-Harbour Line",
  "Trans-Harbour Line",

  // Nerul-Kharkopar Line (3)
  "Nerul-Kharkopar Line", "Nerul-Kharkopar Line", "Nerul-Kharkopar Line",

  // Metro Line 1 (10)
  "Metro Line 1", "Metro Line 1", "Metro Line 1", "Metro Line 1", "Metro Line 1",
  "Metro Line 1", "Metro Line 1", "Metro Line 1", "Metro Line 1", "Metro Line 1",

  // Metro Line 2A (17)
  "Metro Line 2A", "Metro Line 2A", "Metro Line 2A", "Metro Line 2A", "Metro Line 2A",
  "Metro Line 2A", "Metro Line 2A", "Metro Line 2A", "Metro Line 2A", "Metro Line 2A",
  "Metro Line 2A", "Metro Line 2A", "Metro Line 2A", "Metro Line 2A", "Metro Line 2A",
  "Metro Line 2A", "Metro Line 2A",

  // Metro Line 7 (13)
  "Metro Line 7", "Metro Line 7", "Metro Line 7", "Metro Line 7", "Metro Line 7",
  "Metro Line 7", "Metro Line 7", "Metro Line 7", "Metro Line 7", "Metro Line 7",
  "Metro Line 7", "Metro Line 7", "Metro Line 7",

  // Metro Line 3 (19)
  "Metro Line 3", "Metro Line 3", "Metro Line 3", "Metro Line 3", "Metro Line 3",
  "Metro Line 3", "Metro Line 3", "Metro Line 3", "Metro Line 3", "Metro Line 3",
  "Metro Line 3", "Metro Line 3", "Metro Line 3", "Metro Line 3", "Metro Line 3",
  "Metro Line 3", "Metro Line 3", "Metro Line 3", "Metro Line 3",

  // Metro Line 2B (4)
  "Metro Line 2B", "Metro Line 2B", "Metro Line 2B", "Metro Line 2B",

  // Metro Line 9 (3)
  "Metro Line 9", "Metro Line 9", "Metro Line 9"
];

// Approximate distance in km from the starting station of each line
var stationKm = [
  // Western Line (from Churchgate)
  0, 1, 2, 4, 5,
  6, 8, 9, 10, 12,
  13, 15, 17, 18, 20,
  22, 24, 25, 27, 29,
  31, 34, 36, 40, 43,
  48, 52, 56, 60,

  // Central Line (from CSMT)
  0, 1, 2, 4, 5,
  6, 8, 10, 13, 15,
  17, 19, 22, 24, 26,
  28, 30, 33, 36, 40,
  43, 46, 48, 50, 54,
  57, 59, 64, 71, 78,
  85, 94, 100, 106, 113,
  121,
  56, 57, 60, 67, 77,
  82, 86, 93, 100, 104,
  107, 109, 112, 114,

  // Harbour Line (from CSMT)
  3, 4, 6, 7, 9,
  10, 11, 13, 16, 18,
  20, 22, 28, 30, 32,
  34, 36, 39, 42, 45,
  47, 49,

  // Trans-Harbour Line (from Thane)
  2, 4, 7, 10, 12,
  15,

  // Nerul-Kharkopar Line (from Nerul)
  4, 8, 11,

  // Metro Line 1 (from Versova)
  0, 1, 2, 4, 5,
  6, 7, 8, 9, 10,

  // Metro Line 2A (from Dahisar East)
  0, 1, 2, 3, 4,
  5, 6, 7, 8, 9,
  10, 11, 12, 13, 14,
  15, 16,

  // Metro Line 7 (from Dahisar East)
  1.5, 3, 4, 5, 6.5,
  8, 9, 10.5, 12, 13,
  14.5, 15.5, 16.5,

  // Metro Line 3 (from Cuffe Parade)
  0, 1, 3, 5, 6,
  10, 11, 12, 14, 16,
  17, 19, 20, 23, 24,
  26, 29, 31, 33,

  // Metro Line 2B Phase 1 (from Mandale)
  0, 2, 3, 4,

  // Metro Line 9 Phase 1 (from Dahisar East)
  1.5, 3, 4.5
];

// =========================================================================
// PARALLEL ARRAYS FOR INTERCHANGE STATIONS (one-change connections)
// =========================================================================

// Name of each interchange station that connects two lines
var interchangeStations = [
  "Dadar", "Bandra", "Andheri", "Goregaon", "Andheri",
  "Churchgate", "Grant Road", "Mumbai Central", "Mahalaxmi", "Dadar", "Santacruz",
  "CSMT", "Kurla", "Thane", "Ghatkopar", "CSMT", "Dadar",
  "Vashi", "Sanpada", "Nerul", "Panvel", "Nerul", "CBD Belapur",
  "Andheri", "Chembur", "Mankhurd", "CSMT", "Santacruz",
  "Nerul", "CBD Belapur", "Marol Naka",
  "Dahisar East", "Dahisar East", "Dahisar East"
];

// First line connected at this interchange station
var interchangeLine1 = [
  "Western Line", "Western Line", "Western Line", "Western Line", "Western Line",
  "Western Line", "Western Line", "Western Line", "Western Line", "Western Line", "Western Line",
  "Central Line", "Central Line", "Central Line", "Central Line", "Central Line", "Central Line",
  "Harbour Line", "Harbour Line", "Harbour Line", "Harbour Line", "Harbour Line", "Harbour Line",
  "Harbour Line", "Harbour Line", "Harbour Line", "Harbour Line", "Harbour Line",
  "Trans-Harbour Line", "Trans-Harbour Line", "Metro Line 1",
  "Metro Line 2A", "Metro Line 2A", "Metro Line 7"
];

// Second line connected at this interchange station
var interchangeLine2 = [
  "Central Line", "Harbour Line", "Harbour Line", "Harbour Line", "Metro Line 1",
  "Metro Line 3", "Metro Line 3", "Metro Line 3", "Metro Line 3", "Metro Line 3", "Metro Line 3",
  "Harbour Line", "Harbour Line", "Trans-Harbour Line", "Metro Line 1", "Metro Line 3", "Metro Line 3",
  "Trans-Harbour Line", "Trans-Harbour Line", "Trans-Harbour Line", "Trans-Harbour Line", "Nerul-Kharkopar Line", "Nerul-Kharkopar Line",
  "Metro Line 1", "Metro Line 2B", "Metro Line 2B", "Metro Line 3", "Metro Line 3",
  "Nerul-Kharkopar Line", "Nerul-Kharkopar Line", "Metro Line 3",
  "Metro Line 7", "Metro Line 9", "Metro Line 9"
];

// Approximate km of the interchange station along interchangeLine1
var interchangeKm1 = [
  10, 15, 22, 27, 22,
  0, 4, 5, 6, 10, 18,
  0, 15, 33, 19, 0, 9,
  28, 30, 34, 49, 34, 39,
  22, 18, 22, 0, 18,
  21, 26, 7,
  0, 0, 0
];

// Approximate km of the interchange station along interchangeLine2
var interchangeKm2 = [
  9, 15, 22, 27, 3,
  2, 7, 8, 9, 15, 21,
  0, 15, 0, 11, 4, 15,
  18, 16, 21, 36, 0, 3,
  3, 5, 1, 4, 21,
  0, 3, 27,
  0, 0, 0
];

// Find a station's index in stationNames using a simple for loop (-1 if not found)
function findStationIndex(typedName) {
  var cleanTyped = typedName.trim().toLowerCase();
  for (var i = 0; i < stationNames.length; i++) {
    if (stationNames[i].toLowerCase() === cleanTyped) {
      return i;
    }
  }
  return -1;
}

// Check if a station on Western or Central Line is a major Fast Local stop
function isFastStop(name) {
  if (
    name === "Churchgate" || name === "Mumbai Central" || name === "Dadar" ||
    name === "Bandra" || name === "Andheri" || name === "Borivali" ||
    name === "Bhayandar" || name === "Vasai Road" || name === "Virar" ||
    name === "CSMT" || name === "Byculla" || name === "Kurla" ||
    name === "Ghatkopar" || name === "Vikhroli" || name === "Bhandup" ||
    name === "Mulund" || name === "Thane" || name === "Diva" ||
    name === "Dombivli" || name === "Kalyan" || name === "Ambarnath" ||
    name === "Badlapur" || name === "Karjat" || name === "Titwala" ||
    name === "Asangaon" || name === "Kasara"
  ) {
    return true;
  }
  return false;
}

// Check if a line name is one of the operational Mumbai Metro lines
function isMetroLine(lineName) {
  if (
    lineName === "Metro Line 1" || lineName === "Metro Line 2A" ||
    lineName === "Metro Line 2B" || lineName === "Metro Line 3" ||
    lineName === "Metro Line 7" || lineName === "Metro Line 9"
  ) {
    return true;
  }
  return false;
}

// Calculate approximate fare from distance using simple if/else slabs
function getFare(trainType, distance) {
  if (trainType === "metro") {
    if (distance <= metroSlab1Km) {
      return metroFare1;
    } else if (distance <= metroSlab2Km) {
      return metroFare2;
    } else if (distance <= metroSlab3Km) {
      return metroFare3;
    } else {
      return metroFare4;
    }
  } else if (trainType === "first") {
    if (distance <= localSlab1Km) {
      return firstFare1;
    } else if (distance <= localSlab2Km) {
      return firstFare2;
    } else if (distance <= localSlab3Km) {
      return firstFare3;
    } else {
      return firstFare4;
    }
  } else if (trainType === "ac") {
    if (distance <= localSlab1Km) {
      return acFare1;
    } else if (distance <= localSlab2Km) {
      return acFare2;
    } else if (distance <= localSlab3Km) {
      return acFare3;
    } else {
      return acFare4;
    }
  } else {
    if (distance <= localSlab1Km) {
      return secondFare1;
    } else if (distance <= localSlab2Km) {
      return secondFare2;
    } else if (distance <= localSlab3Km) {
      return secondFare3;
    } else {
      return secondFare4;
    }
  }
}

// Calculate approximate total minutes (travel time + waiting time)
function getTime(trainType, distance, isPeak) {
  var minPerKm = slowMinPerKm;
  var waitTime = slowOffPeakWait;

  if (trainType === "fast") {
    minPerKm = fastMinPerKm;
    if (isPeak) { waitTime = fastPeakWait; } else { waitTime = fastOffPeakWait; }
  } else if (trainType === "slow") {
    minPerKm = slowMinPerKm;
    if (isPeak) { waitTime = slowPeakWait; } else { waitTime = slowOffPeakWait; }
  } else if (trainType === "ac") {
    minPerKm = acMinPerKm;
    if (isPeak) { waitTime = acPeakWait; } else { waitTime = acOffPeakWait; }
  } else if (trainType === "metro") {
    minPerKm = metroMinPerKm;
    if (isPeak) { waitTime = metroPeakWait; } else { waitTime = metroOffPeakWait; }
  }

  return Math.round(distance * minPerKm + waitTime);
}

// Return the comparison score based on user preference (lower score wins)
function getScore(pref, time, fare) {
  if (pref === "fastest") {
    return time;
  } else if (pref === "cheapest") {
    return fare;
  } else {
    return time + fare / 5;
  }
}

// Build one HTML table row for the comparison table
function buildTableRow(optionName, time, fare) {
  return "<tr><td>" + optionName + "</td><td>Approx. " + time + " min</td><td>Approx. Rs. " + fare + "</td></tr>";
}

// Find the best interchange index connecting lineA and lineB (-1 if none exists)
function findInterchangeIndex(lineA, lineB, fromKm, toKm) {
  var bestIndex = -1;
  var bestTotal = -1;

  for (var i = 0; i < interchangeStations.length; i++) {
    var l1 = interchangeLine1[i];
    var l2 = interchangeLine2[i];
    var leg1 = 0;
    var leg2 = 0;

    if (l1 === lineA && l2 === lineB) {
      leg1 = interchangeKm1[i] - fromKm;
      if (leg1 < 0) { leg1 = -leg1; }
      leg2 = toKm - interchangeKm2[i];
      if (leg2 < 0) { leg2 = -leg2; }
    } else if (l2 === lineA && l1 === lineB) {
      leg1 = interchangeKm2[i] - fromKm;
      if (leg1 < 0) { leg1 = -leg1; }
      leg2 = toKm - interchangeKm1[i];
      if (leg2 < 0) { leg2 = -leg2; }
    } else {
      continue;
    }

    if (bestIndex === -1 || (leg1 + leg2) < bestTotal) {
      bestIndex = i;
      bestTotal = leg1 + leg2;
    }
  }

  return bestIndex;
}

// Return the absolute difference between two km values
function absKmDiff(km1, km2) {
  var diff = km2 - km1;
  if (diff < 0) {
    diff = -diff;
  }
  return diff;
}

// Main function that runs when the user clicks "Find my route"
function findRoute() {
  var resultBox = document.getElementById("result-box");
  var fromInput = document.getElementById("from-station").value;
  var toInput = document.getElementById("to-station").value;

  // Look up both station names in the parallel arrays
  var fromIndex = findStationIndex(fromInput);
  var toIndex = findStationIndex(toInput);

  // Show an error message if either station is missing or misspelled
  if (fromIndex === -1 || toIndex === -1) {
    resultBox.className = "result-box";
    resultBox.innerHTML = "<p><strong>Station not found, please pick from the suggestions.</strong></p>";
    return;
  }

  // Show a message if the user picked the exact same station twice
  if (fromIndex === toIndex) {
    resultBox.className = "result-box";
    resultBox.innerHTML = "<p><strong>From and To stations cannot be the same. Please choose two different stations.</strong></p>";
    return;
  }

  // Check if stations are on the same line or connected by a single interchange
  var fromLine = stationLines[fromIndex];
  var toLine = stationLines[toIndex];
  var line = fromLine;
  var changeStation = "";
  var leg1Dist = 0;
  var leg2Dist = 0;
  var extraChangeTime = 0;
  var distance = 0;

  if (fromLine === toLine) {
    distance = absKmDiff(stationKm[fromIndex], stationKm[toIndex]);
  } else {
    var changeIndex = findInterchangeIndex(fromLine, toLine, stationKm[fromIndex], stationKm[toIndex]);

    // Stop if no single interchange connects the two lines
    if (changeIndex === -1) {
      resultBox.className = "result-box";
      resultBox.innerHTML = "<p><strong>This journey needs more than one change and is not supported yet.</strong></p>";
      return;
    }

    // Get the interchange km on the From line and on the To line
    var changeKmOnFrom = interchangeKm1[changeIndex];
    var changeKmOnTo = interchangeKm2[changeIndex];
    if (interchangeLine2[changeIndex] === fromLine) {
      changeKmOnFrom = interchangeKm2[changeIndex];
      changeKmOnTo = interchangeKm1[changeIndex];
    }

    leg1Dist = absKmDiff(stationKm[fromIndex], changeKmOnFrom);
    leg2Dist = absKmDiff(changeKmOnTo, stationKm[toIndex]);
    changeStation = interchangeStations[changeIndex];

    // If the user starts or ends right at the interchange station, treat it as direct on the shared line
    if (stationNames[fromIndex] === changeStation) {
      line = toLine;
      distance = leg2Dist;
      changeStation = "";
    } else if (stationNames[toIndex] === changeStation) {
      line = fromLine;
      distance = leg1Dist;
      changeStation = "";
    } else {
      distance = leg1Dist + leg2Dist;
      extraChangeTime = interchangeChangeTime;
    }
  }

  // Read the selected priority radio button
  var pref = "balanced";
  if (document.getElementById("pref-fastest").checked) {
    pref = "fastest";
  } else if (document.getElementById("pref-cheapest").checked) {
    pref = "cheapest";
  }

  // Read the selected Peak / Off-peak radio button
  var isPeak = document.getElementById("time-peak").checked;
  var crowdNote = "Lighter crowds expected during off-peak hours.";
  var timeLabel = "Off-peak";
  if (isPeak) {
    crowdNote = "Heavy crowding expected during peak hours; allow extra boarding time.";
    timeLabel = "Peak";
  }

  // Variables to store the winning route option
  var bestName = "";
  var bestTime = 0;
  var bestFare = 0;
  var bestScore = 0;
  var cardClass = "card-red";
  var otherRows = "";
  var fastNote = "";

  // Check whether both legs are Metro, or one/both legs are suburban trains
  var fromIsMetro = isMetroLine(fromLine);
  var toIsMetro = isMetroLine(toLine);
  if (changeStation === "") {
    fromIsMetro = isMetroLine(line);
    toIsMetro = isMetroLine(line);
  }

  // Handle Metro-only journeys (same line or Metro-to-Metro interchange)
  if (fromIsMetro && toIsMetro) {
    if (changeStation === "") {
      bestName = line;
    } else {
      bestName = fromLine + " to " + toLine;
    }
    bestTime = getTime("metro", distance, isPeak) + extraChangeTime;
    bestFare = getFare("metro", distance);
    cardClass = "card-green";
  } else {
    // Calculate times for suburban train options (adding Metro leg time if one leg is Metro)
    var slowTime = getTime("slow", distance, isPeak) + extraChangeTime;
    var acTime = getTime("ac", distance, isPeak) + extraChangeTime;
    if (fromIsMetro && !toIsMetro) {
      slowTime = getTime("metro", leg1Dist, isPeak) + getTime("slow", leg2Dist, isPeak) + extraChangeTime;
      acTime = getTime("metro", leg1Dist, isPeak) + getTime("ac", leg2Dist, isPeak) + extraChangeTime;
    } else if (!fromIsMetro && toIsMetro) {
      slowTime = getTime("slow", leg1Dist, isPeak) + getTime("metro", leg2Dist, isPeak) + extraChangeTime;
      acTime = getTime("ac", leg1Dist, isPeak) + getTime("metro", leg2Dist, isPeak) + extraChangeTime;
    }

    var slowFare = getFare("second", distance);
    var slowScore = getScore(pref, slowTime, slowFare);

    var acFare = getFare("ac", distance);
    var acScore = getScore(pref, acTime, acFare);

    // Start by setting Slow Local (2nd Class) as the best option
    bestName = "Slow Local (2nd Class)";
    bestTime = slowTime;
    bestFare = slowFare;
    bestScore = slowScore;
    cardClass = "card-red";

    // Check Fast Local only when suburban legs are on Western or Central and stations are fast stops
    var fastAvailable = false;
    if (changeStation === "") {
      fastAvailable = (line === "Western Line" || line === "Central Line") &&
        isFastStop(stationNames[fromIndex]) && isFastStop(stationNames[toIndex]);
    } else {
      var leg1FastOk = fromIsMetro || ((fromLine === "Western Line" || fromLine === "Central Line") && isFastStop(stationNames[fromIndex]) && isFastStop(changeStation));
      var leg2FastOk = toIsMetro || ((toLine === "Western Line" || toLine === "Central Line") && isFastStop(changeStation) && isFastStop(stationNames[toIndex]));
      fastAvailable = leg1FastOk && leg2FastOk;
    }

    var fast2Time = 0;
    var fast2Fare = 0;
    var fast1Time = 0;
    var fast1Fare = 0;

    if (fastAvailable) {
      fast2Time = getTime("fast", distance, isPeak) + extraChangeTime;
      if (fromIsMetro && !toIsMetro) {
        fast2Time = getTime("metro", leg1Dist, isPeak) + getTime("fast", leg2Dist, isPeak) + extraChangeTime;
      } else if (!fromIsMetro && toIsMetro) {
        fast2Time = getTime("fast", leg1Dist, isPeak) + getTime("metro", leg2Dist, isPeak) + extraChangeTime;
      }

      fast2Fare = getFare("second", distance);
      var fast2Score = getScore(pref, fast2Time, fast2Fare);

      if (fast2Score < bestScore || (fast2Score === bestScore && fast2Time < bestTime)) {
        bestName = "Fast Local (2nd Class)";
        bestTime = fast2Time;
        bestFare = fast2Fare;
        bestScore = fast2Score;
        cardClass = "card-red";
      }

      fast1Time = fast2Time;
      fast1Fare = getFare("first", distance);
      var fast1Score = getScore(pref, fast1Time, fast1Fare);

      if (fast1Score < bestScore || (fast1Score === bestScore && fast1Time < bestTime)) {
        bestName = "Fast Local (1st Class)";
        bestTime = fast1Time;
        bestFare = fast1Fare;
        bestScore = fast1Score;
        cardClass = "card-red";
      }
    } else {
      fastNote = "<p><em>Note: Fast local trains are skipped because fast service does not stop at one or more stations on this route.</em></p>";
    }

    // Compare AC Local against the current best option
    if (acScore < bestScore || (acScore === bestScore && acTime < bestTime)) {
      bestName = "AC Local";
      bestTime = acTime;
      bestFare = acFare;
      bestScore = acScore;
      cardClass = "card-teal";
    }

    // Add Metro label when one leg uses a Metro line
    var suffix = "";
    if (fromIsMetro || toIsMetro) {
      suffix = " + Metro";
      bestName = bestName + suffix;
    }

    // Build rows for the other available options
    if (bestName !== "Slow Local (2nd Class)" + suffix) {
      otherRows = otherRows + buildTableRow("Slow Local (2nd Class)" + suffix, slowTime, slowFare);
    }
    if (fastAvailable && bestName !== "Fast Local (2nd Class)" + suffix) {
      otherRows = otherRows + buildTableRow("Fast Local (2nd Class)" + suffix, fast2Time, fast2Fare);
    }
    if (fastAvailable && bestName !== "Fast Local (1st Class)" + suffix) {
      otherRows = otherRows + buildTableRow("Fast Local (1st Class)" + suffix, fast1Time, fast1Fare);
    }
    if (bestName !== "AC Local" + suffix) {
      otherRows = otherRows + buildTableRow("AC Local" + suffix, acTime, acFare);
    }
  }

  // Build the HTML output for the winning route and comparison table
  var output = "<h3>Recommended Option: " + bestName + "</h3>";
  output = output + "<ul>";
  if (changeStation === "") {
    output = output + "<li><strong>Board at:</strong> " + stationNames[fromIndex] + " (" + line + ")</li>";
    output = output + "<li><strong>Service:</strong> " + bestName + " (" + timeLabel + " hours)</li>";
    output = output + "<li><strong>Approximate Distance:</strong> " + distance + " km</li>";
    output = output + "<li><strong>Alight at:</strong> " + stationNames[toIndex] + "</li>";
  } else {
    output = output + "<li><strong>Board at:</strong> " + stationNames[fromIndex] + " (" + fromLine + ")</li>";
    output = output + "<li><strong>Change at:</strong> " + changeStation + " (to " + toLine + ", approx. " + extraChangeTime + " min change)</li>";
    output = output + "<li><strong>Alight at:</strong> " + stationNames[toIndex] + " (" + toLine + ")</li>";
    output = output + "<li><strong>Service:</strong> " + bestName + " (" + timeLabel + " hours)</li>";
    output = output + "<li><strong>Approximate Distance:</strong> " + distance + " km (" + leg1Dist + " km + " + leg2Dist + " km)</li>";
  }
  output = output + "</ul>";
  output = output + "<p><strong>Estimated Time (approximate):</strong> " + bestTime + " minutes</p>";
  output = output + "<p><strong>Estimated Fare (approximate):</strong> Rs. " + bestFare + "</p>";
  output = output + "<p><strong>Crowd Note:</strong> " + crowdNote + "</p>";
  output = output + fastNote;

  if (otherRows !== "") {
    output = output + "<h4>Other Available Options (Approximate)</h4>";
    output = output + "<div class='table-wrap'><table>";
    output = output + "<tr><th>Train Option</th><th>Approx. Time</th><th>Approx. Fare</th></tr>";
    output = output + otherRows;
    output = output + "</table></div>";
  } else {
    output = output + "<p>No other rail options are available on this line.</p>";
  }

  output = output + "<p style='margin-top:10px; font-size:0.85rem;'>All times and fares are approximate (data checked on: 2026-12-09).</p>";

  // Update the result card colour and text on the page
  resultBox.className = "result-box " + cardClass;
  resultBox.innerHTML = output;
}

// Connect the "Find my route" button click to the findRoute function
document.getElementById("find-btn").addEventListener("click", findRoute);
