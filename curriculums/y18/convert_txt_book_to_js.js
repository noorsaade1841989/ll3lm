#!/usr/bin/env node
/**
 * أداة تحويل كتب الجوارح السبع النصية (.txt) للسنة 18 إلى ملفات منهج (.js) جاهزة للتضمين التلقائي
 * الاستخدام:
 *   node convert_txt_book_to_js.js <رقم_الجارحة_1_إلى_7> <مسار_ملف_الكتاب.txt>
 * الأرقام المعتمدة للجوارح:
 *   1 = اللسان (الإدارة)   | 2 = العينين (البيان البصري) | 3 = الأذنين (البيان السمعي)
 *   4 = اليدين (الهندسة)   | 5 = الرجلين (الحركة والطاقة) | 6 = البطن (الطب والعلوم)
 *   7 = الفرج (السلوك والأمان)
 */
'use strict';
const fs = require('fs');
const path = require('path');

const SLUGS = {
  1: 'curriculum-s3-y18-b1-lisan.js',
  2: 'curriculum-s3-y18-b2-aynayn.js',
  3: 'curriculum-s3-y18-b3-udhunayn.js',
  4: 'curriculum-s3-y18-b4-yadayn.js',
  5: 'curriculum-s3-y18-b5-rijlayn.js',
  6: 'curriculum-s3-y18-b6-batn.js',
  7: 'curriculum-s3-y18-b7-farj.js'
};

const organId = parseInt(process.argv[2], 10);
const txtPath = process.argv[3];
if (!SLUGS[organId] || !txtPath) {
  console.error('Usage: node convert_txt_book_to_js.js <1..7> <book.txt>');
  process.exit(1);
}

const clean = fs.readFileSync(txtPath, 'utf8').replace(/\r\n/g, '\n');
const bookNameMatch = clean.match(/\[اسم الكتاب\]:\s*(.+)/);
const doorMatch = clean.match(/\[الباب الجامع\]:\s*(.+)/);
const guideMatch = clean.match(/\[منهجية الكتاب ودليل الاستخدام للمعلم الذكي\]:\s*\n([\s\S]*?)(?=\n\[الفهرس العام)/);
const lessonRegex = /={20,}\n\[الدرس\s+(\d+)\s+من\s+28\]\n\[التخصص\]:\s*(.+)\n\[الباب\]:\s*(.+)\n={20,}\n([\s\S]*?)(?=(?:={20,}\n\[الدرس\s+\d+\s+من\s+28\])|$)/g;

const lessons = {};
let m, count = 0;
while ((m = lessonRegex.exec(clean)) !== null) {
  const num = parseInt(m[1], 10);
  const body = m[4].trim();
  const defMatch = body.match(/\[تعريف التخصص وموضوعه وغايته\]:\s*\n([\s\S]*?)(?=\n\[الأفكار والمحاور الرئيسية للتخصص\]:)/);
  const axesMatch = body.match(/\[الأفكار والمحاور الرئيسية للتخصص\]:\s*\n([\s\S]*?)(?=\n\[المهارات والمخرجات التطبيقية للتخصص\]:)/);
  const outMatch = body.match(/\[المهارات والمخرجات التطبيقية للتخصص\]:\s*\n([\s\S]*?)$/);
  const axesRaw = axesMatch ? axesMatch[1].trim() : '';
  const axes = [...axesRaw.matchAll(/(?:^|\n)(\d+)\.\s+([^\n]+)\n([\s\S]*?)(?=(?:\n\d+\.\s+[^\n]+\n)|$)/g)].map(am => ({
    num: parseInt(am[1], 10),
    heading: am[2].trim(),
    text: am[3].trim()
  }));
  lessons[num] = {
    num,
    title: m[2].trim(),
    door: m[3].trim(),
    definition: defMatch ? defMatch[1].trim() : '',
    axes,
    outputs: outMatch ? outMatch[1].trim() : ''
  };
  count++;
}
if (count !== 28) throw new Error('Expected 28 lessons, found ' + count);

const outObj = {
  id: organId,
  bookTitle: bookNameMatch ? bookNameMatch[1].trim() : '',
  grandDoor: doorMatch ? doorMatch[1].trim() : '',
  methodology: guideMatch ? guideMatch[1].trim() : '',
  isCompleteBook: true,
  lessons
};

const outFile = path.join(__dirname, SLUGS[organId]);
fs.writeFileSync(outFile, [
  '(function() {',
  '  window.STAGE3_Y18_ORGAN_BOOKS = window.STAGE3_Y18_ORGAN_BOOKS || {};',
  '  const bookData = ' + JSON.stringify(outObj, null, 2) + ';',
  '  if (typeof window.registerStage3Y18Book === "function") window.registerStage3Y18Book(' + organId + ', bookData);',
  '  else window.STAGE3_Y18_ORGAN_BOOKS[' + organId + '] = Object.assign(window.STAGE3_Y18_ORGAN_BOOKS[' + organId + '] || {}, bookData);',
  '})();',
  ''
].join('\n'), 'utf8');
console.log('Generated:', outFile, '(' + count + ' lessons)');
