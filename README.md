# Praktikum KP26 Docusaurus

## Pre-requisites
- NodeJS >= 20

## Installation
1. Clone Repository ini: ```git clone https://github.com/Ikkaru/praktium_KP26.git```
2. Masuk ke directory: ```cd ./praktikum_KP26```
3. Install Package: ```npm install```
4. Buat Branch baru
5. Tulis docs yang ingin dibuat
6. Push ke remote repository github 
7. Open pull request ke branch yang ingin di merge

## Guide
Materi terletak pada directory ```./docs/materi``` di dalamnya terdapat beberapa folder ```week``` yang digunakan untuk menulis materi perminggu.

### How to write
File ditulis dalam format markdown dengan ekstensi ```.mdx``` atau ```.md```.
<br>
Penulisan dapat menggunakan formating yang disupport pada sebuah file markdown seperti Heading, Code, dll.
<br>
File tersebut secara otomatis akan terindek dan masuk ke dalam sidebar pada docusaurus.
<br>
Pada bagian awal file markdown terdapat metadata:
```
---
sidebar_position: // Untuk mengatur urutan docs tersebut di dalam sidebar

// Optional
id: my-doc-id
title: My document title 
---
```
<br>
H1 atau Heading 1 otomatis akan menjadi judul dari docs tersebut

