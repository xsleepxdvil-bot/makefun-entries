import os

LINE = "Sorry — I spent Monday and Tuesday polishing the easy 10% so I'd feel productive, then met the hard 90% this morning like we'd never been introduced."

os.makedirs("/output", exist_ok=True)
with open("/output/entry.txt", "w", encoding="utf-8") as f:
    f.write(LINE)
