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

## Source code praktikum

Source code disimpan di repository terpisah dengan struktur berikut:

```
Kelas A/week1/
Kelas A/week2/
Kelas B/week1/
Kelas B/week2/
```

Saat website dibuat, script `prebuild` membaca folder tersebut melalui GitHub Contents API.
Halaman materi hanya menampilkan tombol untuk kelas yang memiliki isi pada week yang sama.

Untuk mengaktifkan discovery, konfigurasi [source-code.config.mjs](source-code.config.mjs):

```js
export const sourceCodeConfig = {
	repositoryOwner: 'nama-owner',
	repositoryName: 'nama-repository',
	repositoryBranch: 'main',
	classes: ['Kelas A', 'Kelas B'],
};
```

Repository source harus public jika `GITHUB_TOKEN` tidak diatur. `GITHUB_TOKEN` opsional hanya dipakai saat build dan tidak dikirim ke browser.

Karena situs ini menghasilkan file statis, push ke repository source perlu memicu deploy hook atau workflow deployment repository ini. Setelah build selesai, tombol akan tersedia tanpa perubahan manual pada file materi.

