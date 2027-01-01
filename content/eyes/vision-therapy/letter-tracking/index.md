+++
title = "Letter Tracking"
description = "Find each letter of the alphabet in order from A-Z."
aliases = ["vision-therapy/letter-tracking"]
in_search_index = false
updated = 2026-01-01

[extra]
caution = "Always follow your vision therapist's guidance."
orientation = "portrait"
site_version = 1
toc_level = 2
see_also = [
  { title = "Alphabet Saccades", href = "https://aworkoutaday.com/exercises?Name=Alphabet+Saccades" },
  { title = "Flipper Accommodation", href = "https://aworkoutaday.com/exercises?Name=Flipper+Accommodation" },
  { title = "Use light and bright colors." },
  { title = "Print Settings<br>☑ Background Graphics" },
]
options = [
  { name = "Reset", id = "reset", type = "reset" },
  { name = "Red Color", id = "red-color", type = "color", value = "#FF0000", global = true },
  { name = "Green Color", id = "green-color", type = "color", value = "#00FF00" },
  { name = "Red/Green Stripes", id = "red-green-checkbox", type = "checkbox" },
  { name = "Letters", id = "letters-text", type = "text", value = "ABCDEFGHIJKLMNOPQRSTUVWXYZ" },
  { name = "Letter Spacing", id = "letter-spacing-range", type = "range", min = 0, max = 5, step = 0.1, value = 0 },
  { name = "Line Height", id = "line-height-range", type = "range", min = 1, max = 2, step = 0.1, value = 1.5 },
  { name = "Font Size", id = "font-size-range", type = "range", min = 10, max = 60, value = 25 },
  { name = "Paragraphs", id = "paragraphs-range", type = "range", min = 1, max = 5, value = 1 },
  { name = "Paragraph Length", id = "length-range", type = "range", min = 5, max = 20, value = 10 },
  { name = "Regenerate", id = "regenerate", type = "button" },
]
+++

{{ <hidden page={page} section={section} /> }}

<div id="letter-tracking" class="chart">
  <p></p>
  <p></p>
  <p></p>
  <p></p>
  <p></p>
</div>
