// १. आफ्नो Spreadsheet ID यहाँ राख्नुहोस्
const SPREADSHEET_ID = '14ztu10pMGHsIVlxS8o3j-MfY2nBaUk_gV2t_InKmJkA';
// २. आफ्नो Sheet को नाम यहाँ राख्नुहोस् (Example: 'Sheet1')
const SHEET_NAME = 'Sheet1';

function doPost(e) {
  try {
    var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
    var sheet = ss.getSheetByName(SHEET_NAME);
    var data = JSON.parse(e.postData.contents);
    
    // बहु-विकल्प (Arrays) लाई मिलाउने (String बनाउने)
    Object.keys(data).forEach(function(key) {
      if (Array.isArray(data[key])) {
        data[key] = data[key].join(", ");
      }
    });

    // फारमको बुँदा ४.४ का विभिन्न कारणहरूलाई एउटै कोलममा मिलाउने
    var failureReasons = [
      data.karan_kagajat, 
      data.karan_karmachari, 
      data.karan_na, 
      data.karan_ghus
    ].filter(Boolean).join(", ");

    // सिटमा नयाँ रो (Row) थप्ने
    sheet.appendRow([
      data.timestamp,           // A
      data.survey_date,         // B
      data.pradesh,             // C
      data.jilla,               // D
      data.sthaaniya_taha,      // E
      data.gender,              // F
      data.karyalay_1,          // G
      data.karyalay_2,          // H
      data.karyalay_3,          // I
      data.mukhya_karyalay,     // J
      data.janakari_chha,       // K
      data.samay_janakari,      // L
      data.kaam_bhayeko,        // M
      failureReasons,           // N
      data.sahayog_parera,      // O
      data.helper_type,         // P
      data.ghus_parera,         // Q
      data.ghus_diye_kaslai,    // R
      data.santushti_positive,  // S
      data.santushti_negative,  // T
      data.satisfaction_flag,   // U
      data.sujhaw,              // V
      data.ramro_karyalay,      // W
      data.weak_karyalay,       // X
      data.suchana_hak,         // Y
      data.ujuri_gareko,        // Z
      data.sunuwai_sahabhagi,   // AA
      data.bikas_janakari,      // AB
      data.bikas_sahabhagi,     // AC
      data.gunastar,            // AD
      data.suchana_pati,        // AE
      data.yojana_santushti,    // AF
      data.asantushti_karan_yojana, // AG
      data.asantushti_karan_other   // AH
    ]);

    return ContentService.createTextOutput("Success").setMimeType(ContentService.MimeType.TEXT);
  } catch (err) {
    return ContentService.createTextOutput("Error: " + err.message).setMimeType(ContentService.MimeType.TEXT);
  }
}

function doGet() {
  var ss = SpreadsheetApp.openById(SPREADSHEET_ID);
  var sheet = ss.getSheetByName(SHEET_NAME);
  var rows = sheet.getDataRange().getValues();
  var data = [];
  
  // ड्यासबोर्डको लागि आवश्यक तथ्याङ्क मात्र पठाउने
  for (var i = 1; i < rows.length; i++) {
    data.push({
      timestamp: rows[i][0], survey_date: rows[i][1], pradesh: rows[i][2],
      jilla: rows[i][3], sthaaniya_taha: rows[i][4], gender: rows[i][5],
      mukhya_karyalay: rows[i][9], ghus_parera: rows[i][16], sahayog_parera: rows[i][14],
      satisfaction_flag: rows[i][20], bikas_janakari: rows[i][27]
    });
  }
  return ContentService.createTextOutput(JSON.stringify(data)).setMimeType(ContentService.MimeType.JSON);
}