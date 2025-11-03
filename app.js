// Load the toxicity model once
let modelPromise = toxicity.load(0.9);

async function analyze() {
  const text = document.getElementById('inputText').value;
  if (!text.trim()) {
    document.getElementById('result').innerText = "Please type something!";
    return;
  }
  document.getElementById('result').innerText = "Analyzing...";

  const model = await modelPromise;
  const predictions = await model.classify([text]);
  let result = '';
  let toxicLabels = predictions.filter(p => p.results[0].match).map(p => p.label);

  if (toxicLabels.length === 0) {
    result = "<span style='color:green;'>This text is NOT toxic (positive/neutral sentiment).</span>";
  } else {
    result = "<span style='color:red;'>Toxicity Detected: " + toxicLabels.join(', ') + ".</span>";
  }
  document.getElementById('result').innerHTML = result;
}