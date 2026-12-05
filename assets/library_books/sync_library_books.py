#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
أداة المزامنة الموحّدة لكتب مكتبة «مدرسة العلم» (sync_library_books.py)
تقرأ جميع ملفات الكتب النصية (.txt) داخل مجلد assets/library_books/txt/
وتولّد منها تلقائياً نسخ (.js) داخل assets/library_books/js/ ليعمل المشروع محلياً (file://) وعبر الويب من مصدر نصي واحد دون ازدواجية تعديل.
"""
import json
import os
import sys

def main():
    base_dir = os.path.dirname(os.path.abspath(__file__))
    txt_dir = os.path.join(base_dir, "txt")
    js_dir = os.path.join(base_dir, "js")
    os.makedirs(js_dir, exist_ok=True)

    if not os.path.isdir(txt_dir):
        print("⚠️ لم يتم العثور على مجلد txt بجانب الأداة:", txt_dir)
        sys.exit(1)

    count = 0
    for fn in sorted(os.listdir(txt_dir)):
        if not fn.lower().endswith(".txt"):
            continue
        slug = os.path.splitext(fn)[0]
        src_path = os.path.join(txt_dir, fn)
        dst_path = os.path.join(js_dir, slug + ".js")
        with open(src_path, "r", encoding="utf-8") as f:
            raw_text = f.read().lstrip("\ufeff")
        js_payload = (
            "window.__AL3LM_LIBRARY_RAW__ = window.__AL3LM_LIBRARY_RAW__ || {};\n"
            f"window.__AL3LM_LIBRARY_RAW__[{json.dumps(slug, ensure_ascii=False)}] = "
            f"{json.dumps(raw_text, ensure_ascii=False)};\n"
        )
        with open(dst_path, "w", encoding="utf-8") as out:
            out.write(js_payload)
        count += 1
        print(f"✓ تم تحديث: js/{slug}.js ({len(raw_text):,} حرف)")

    print(f"\n✅ اكتملت المزامنة الموحدة بنجاح لعدد ({count}) كتاباً.")

if __name__ == "__main__":
    main()
