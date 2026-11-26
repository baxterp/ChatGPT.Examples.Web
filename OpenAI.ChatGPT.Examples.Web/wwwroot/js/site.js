
var language = '';

function LanguageSelected(languageIN) {
  language = languageIN;
  $('#lblLang').html(language + ' selected');
  $('#btnSubmit').prop("disabled", false);
}

function GetCSharpModel() {

  var systemPrompt = "Create the appropriate C# classes to contain the follwoing JSON object.";
  var userPrompt = $('#inputText').val();

  var promptsToSend = new Array();
  promptsToSend.push(systemPrompt);
  promptsToSend.push(userPrompt);

  const jsonData = {
    prompts: promptsToSend
  };

  ShowOverlay('Please wait..');

  fetch('Home/GetPromptResponse', {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(jsonData.prompts)
  })
    .then(res => res.json())
    .then(function (data) {
      HideOverlay();
      $('#outputText').html(data);
    });
}

function GetJobCoverLetter() {

  var systemPrompt = "Given the following CV and job description provide a job cover letter";
  var userPrompt = $('#inputText').val();

  var promptsToSend = new Array();
  promptsToSend.push(systemPrompt);
  promptsToSend.push(userPrompt);

  const jsonData = {
    prompts: promptsToSend
  };

  ShowOverlay('Please wait..');

  fetch('JobCoverLetter/GetJobCoverLetter', {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(jsonData.prompts)
  })
    .then(res => res.json())
    .then(function (data) {
      HideOverlay();
      $('#outputText').html(data);
    });
}

function GetSQLQuery() {

  var systemPrompt = $('#inputText1').val();
  var userPrompt = $('#inputText2').val();

  var promptsToSend = new Array();
  promptsToSend.push(systemPrompt);
  promptsToSend.push(userPrompt);

  const jsonData = {
    prompts: promptsToSend
  };

  ShowOverlay('Please wait..');

  fetch('Home/GetPromptResponse', {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(jsonData.prompts)
   })
    .then(res => res.json())
    .then(function (data) {
      HideOverlay();
      $('#outputText').html(data);
    });
}

function GetExplanation() {
  var systemPrompt = 'Explain a complicated piece of code';
  var userPrompt = $('#inputText').val();

  var promptsToSend = new Array();
  promptsToSend.push(systemPrompt);
  promptsToSend.push(userPrompt);

  const jsonData = {
    prompts: promptsToSend
  };

  ShowOverlay('Please wait..');

  fetch('Home/GetPromptResponse', {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(jsonData.prompts)
  })
  .then(res => res.json())
  .then(function (data) {
    HideOverlay();
    $('#outputText').html(data);
  });
}

function ShowOverlay(message) {
  $("#divOverlay").LoadingOverlay("show", {
    text: message,
    background: "rgba(8, 13, 25, 0.84)",
    imageColor: "#8b5cf6",
    textColor: "#c4b5fd",
    imageAnimation: "pulse",
    maxSize: "64px",
    minSize: "32px",
    textResizeFactor: "1.05",
    textAutoResize: true,
    fade: [250, 150]
  });
}

function HideOverlay() {
  $("#divOverlay").LoadingOverlay("hide");
}

function GetTranslation() {

  var systemPrompt = 'You will be provided with a sentence in English, and your task is to translate it into ' + language;
  var userPrompt = $('#inputText').val();

  var promptsToSend = new Array();
  promptsToSend.push(systemPrompt);
  promptsToSend.push(userPrompt);

  const jsonData = {
    prompts: promptsToSend
  };

  ShowOverlay('Please wait..');

  fetch('Home/GetPromptResponse', {
    method: 'POST',
    headers: {
      'Accept': 'application/json',
      'Content-Type': 'application/json'
    },
    body: JSON.stringify(jsonData.prompts)
  })
  .then(res => res.json())
  .then(function (data) {
    HideOverlay();
    $('#outputText').html(data);
  });
}

function SummarizeDocument() {
  const fileInput = document.getElementById('fileInput');
  const outputText = document.getElementById('outputText');

  if (!fileInput.files || fileInput.files.length === 0) {
    alert('Please select a Word document.');
    return;
  }

  const formData = new FormData();
  formData.append('file', fileInput.files[0]);

  ShowOverlay('Please wait..');

  fetch('/WordDocument/WordDocSummarize', {
    method: 'POST',
    body: formData
  })
    .then(response => {
      if (!response.ok) throw new Error('Network response was not ok');
      return response.text();
    })
    .then(summary => {
      outputText.value = summary;
			fileInput.value = ''; 
      HideOverlay();
    })
    .catch(error => {
      outputText.value = 'Error: ' + error.message;
    });
}

$(function () {
  $('#examplesBtn').on("click", (function () {
    $('#examplesDD').toggleClass('show');
  }));
  $('#langBtn').on("click", (function () {
    $('#langDD').toggleClass('show');
  }));
  $('#lblLang').html('none selected');
});