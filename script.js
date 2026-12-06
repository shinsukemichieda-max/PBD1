// =========================================================================================
// 1. DATA SOAL (DISIMPAN SEBAGAI VARIABEL JAVASCRIPT)
// Tambahkan field 'rationale' (Pembahasan) untuk umpan balik instan.
// =========================================================================================

const dataSoal = [

  [
  {
    "id": 50,
    "soal": "Berikut ini adalah coding menggunakan Java yaitu spesifik membuat Class Person yang paling tepat adalah ....",
    "opsi_a": "public subclass Person {<br>String name = \"Petanikode\";<br>int age = 22;<br>}",
    "opsi_b": "public class Person {<br>String name = \"Petanikode\";<br>int age = 22;<br>}",
    "opsi_c": "public class Person {<br>Char name = Petanikode;<br>int age = 22;<br>}",
    "opsi_d": "public Person {<br>String name = Petanikode;<br>int age = 22;<br>}",
    "jawaban": "B",
    "rationale": "Pilihan B benar karena deklarasi kelas Java menggunakan kata kunci class diikuti nama kelas Person. Tipe data String digunakan untuk menyimpan teks Petanikode, sedangkan int digunakan untuk menyimpan umur berupa bilangan bulat."
  },
  {
    "id": 51,
    "soal": "Polymorphism terbagi dua yaitu Static Polymorphism dan Dynamic Polymorphism, pernyataan static polymorphism yang paling tepat adalah ....",
    "opsi_a": "menggunakan kemampuan overload java, dapat memiliki lebih dari 1 method, dengan nama yang sama didalam suatu class",
    "opsi_b": "constructor dapat di overload",
    "opsi_c": "method yang di-overload dan yang meng-overload sebenarnya adalah method-method yang benar-benar berbeda",
    "opsi_d": "static polymorphism di overload oleh method-method yang sama",
    "jawaban": "A",
    "rationale": "Static Polymorphism terjadi melalui method overloading, yaitu penggunaan lebih dari satu method dengan nama yang sama dalam satu class, tetapi memiliki parameter yang berbeda."
  },
  {
    "id": 52,
    "soal": "Perhatikan sintaks berikut:<br>try {<br>throw new Exception(\"Kesalahan terjadi\");<br>}<br>catch (Exception e) {<br>System.out.println(e);<br>}<br>Potongan program Java berikut disebut dengan ....",
    "opsi_a": "Try",
    "opsi_b": "Catch",
    "opsi_c": "Finally",
    "opsi_d": "Throw",
    "jawaban": "D",
    "rationale": "Keyword throw digunakan untuk melempar exception secara manual dalam Java. Pada kode tersebut, throw new Exception digunakan untuk menghasilkan exception yang kemudian ditangkap oleh blok catch."
  },
  {
  "id": 53,
  "soal": "Komponen Utama GUI Java adalah JFC (Java Fundamental Class), yang terdiri dari beberapa komponen antara lain, kecuali ....",
  "opsi_a": "Koordinata GUI",
  "opsi_b": "AWT (Abstract Windows Toolkit)",
  "opsi_c": "New Project",
  "opsi_d": "Event Handler",
  "jawaban": "C",
  "rationale": "New Project bukan merupakan komponen utama JFC (Java Foundation Classes). AWT dan Event Handler berkaitan dengan pengembangan GUI Java, sedangkan New Project merupakan perintah untuk membuat proyek baru."
},
{
  "id": 54,
  "soal": "Berikut adalah beberapa komponen Swing pada Java antara lain, kecuali ....",
  "opsi_a": "JComponent",
  "opsi_b": "JButton",
  "opsi_c": "JCheckBox",
  "opsi_d": "JCheckBox",
  "jawaban": "Tidak dapat ditentukan",
  "rationale": "Semua pilihan yang tersedia merupakan komponen atau kelas yang berkaitan dengan Swing Java. Pilihan C dan D bahkan sama-sama JCheckBox. Kemungkinan terdapat kesalahan penulisan pada soal atau pilihan jawaban."
},
{
  "id": 55,
  "soal": "Program yang digunakan untuk menyimpan hasil eksekusi pengambilan data adalah ....",
  "opsi_a": "System.out.println (\"ID Buku: \") + rs.getInt ()",
  "opsi_b": "int idBuku = rs.getInt(\"id_buku\");",
  "opsi_c": "String sql = \"SELECT * FROM buku\";",
  "opsi_d": "String idBuku = rs.getString(id_buku);",
  "jawaban": "B",
  "rationale": "Pilihan B benar karena variabel idBuku digunakan untuk menyimpan hasil pengambilan data dari kolom id_buku menggunakan method rs.getInt(). Hasilnya disimpan dalam variabel bertipe int."
},
{
  "id": 56,
  "soal": "Komponen yang digunakan untuk CRUD Java adalah sebagai berikut, kecuali ....",
  "opsi_a": "import java.io.BufferedReader",
  "opsi_b": "import java.io.InputStreamReader",
  "opsi_c": "import java.io.DriverManager",
  "opsi_d": "import java.io.String",
  "jawaban": "D",
  "rationale": "String tidak perlu diimpor karena sudah tersedia secara otomatis dalam package java.lang. Namun, opsi C juga salah package: DriverManager berada di java.sql, bukan java.io. Jadi, soal ini memiliki dua opsi yang tidak tepat."
},
{
  "id": 57,
  "soal": "Istilah Object Oriented Programming (OOP) pertama kali digunakan oleh ....",
  "opsi_a": "Microsoft Research",
  "opsi_b": "IBM Research",
  "opsi_c": "Xerox PARC",
  "opsi_d": "Bell Labs",
  "jawaban": "C",
  "rationale": "Istilah Object Oriented Programming (OOP) dikenal melalui perkembangan bahasa pemrograman Smalltalk di Xerox PARC."
},
{
  "id": 58,
  "soal": "Berikut ini urutan Source Code ke Running Program yang paling tepat adalah ....",
  "opsi_a": "Compiler -> Source file -> editor -> Class file -> virtual machine (Library file) -> Running Program",
  "opsi_b": "Source file -> editor -> Compiler -> Class file -> virtual machine (Library file) -> Running Program",
  "opsi_c": "Editor -> Source file -> Compiler -> Class file -> virtual machine (Library file) -> Running Program",
  "opsi_d": "Source file -> Compiler -> editor -> Class file -> virtual machine (Library file) -> Running Program",
  "jawaban": "C",
  "rationale": "Urutan yang tepat adalah menulis kode menggunakan editor, menyimpannya sebagai source file, mengompilasi kode menjadi class file, kemudian menjalankannya melalui Java Virtual Machine (JVM) dengan dukungan library."
},
{
  "id": 59,
  "soal": "Jelaskan tentang tahapan atau langkah instalasi Java, urutan yang benar adalah ....",
  "opsi_a": "Mengunduh JDK, menginstal JDK, mengkonfigurasi PATH, memverifikasi instalasi",
  "opsi_b": "Mengunduh JRE, menginstal JDK, mengkonfigurasi PATH, memverifikasi instalasi",
  "opsi_c": "Mengunduh IDE, menginstal JDK, mengkonfigurasi PATH, mengunduh JRE",
  "opsi_d": "Mengunduh JDK, menginstal JRE, memverifikasi instalasi, mengkonfigurasi PATH",
  "jawaban": "A",
  "rationale": "Langkah instalasi Java yang benar dimulai dengan mengunduh JDK, menginstalnya, mengatur PATH agar perintah Java dapat dikenali oleh sistem, kemudian memverifikasi instalasi."
},
{
  "id": 60,
  "soal": "Pengertian Path pada proses instalasi Java adalah ....",
  "opsi_a": "Path adalah variabel lingkungan yang menentukan lokasi file konfigurasi Java",
  "opsi_b": "Path adalah variabel lingkungan yang menentukan direktori yang berisi file eksekusi Java, memungkinkan perintah Java dijalankan dari baris perintah di mana saja",
  "opsi_c": "Path adalah file yang berisi semua file library Java yang digunakan oleh aplikasi",
  "opsi_d": "Path adalah direktori yang menyimpan file source code Java",
  "jawaban": "B",
  "rationale": "PATH adalah variabel lingkungan yang berisi lokasi direktori program Java, seperti javac dan java, sehingga perintah tersebut dapat dijalankan melalui Command Prompt atau Terminal tanpa mengetikkan lokasi lengkapnya."
},
{
  "id": 61,
  "soal": "Berapa rentang nilai yang dapat digunakan untuk tipe data byte pada pemrograman Java adalah ....",
  "opsi_a": "-128 hingga 127",
  "opsi_b": "0 hingga 255",
  "opsi_c": "-32768 hingga 32767",
  "opsi_d": "-2147483648 hingga 2147483647",
  "jawaban": "A",
  "rationale": "Tipe data byte pada Java menggunakan 8 bit dan memiliki rentang nilai dari -128 sampai 127."
},
{
  "id": 62,
  "soal": "Sintaks dasar pada pemrograman Java berikut yang paling tepat adalah ....",
  "opsi_a": "public class Main {<br>    public static void main(String[] args) {<br>        System.out.println(\"Hello, World!\");<br>    }<br>}",
  "opsi_b": "class Main {<br>    public void main(String[] args) {<br>        System.out.println(\"Hello, World!\");<br>    }<br>}",
  "opsi_c": "public class Main {<br>    public static void start(String[] args) {<br>        System.out.println(\"Hello, World!\");<br>    }<br>}",
  "opsi_d": "public Main {<br>    public static voidmain() {<br>        System.out.println(\"Hello, World!\");<br>    }<br>}",
  "jawaban": "A",
  "rationale": "Sintaks Java yang benar menggunakan public class Main dan method public static void main(String[] args). Perintah System.out.println() digunakan untuk menampilkan teks."
},
{
  "id": 63,
  "soal": "Manakah dari contoh berikut yang merupakan cara yang benar untuk mendeklarasikan dan menginisialisasi string dalam pemrograman Java ....",
  "opsi_a": "String greeting = \"Hello, World!\";",
  "opsi_b": "string greeting = \"Hello, World!\";",
  "opsi_c": "String greeting = new String(\"Hello, World!\");",
  "opsi_d": "String greeting = (Hello, World!);",
  "jawaban": "A",
  "rationale": "Deklarasi String yang benar dapat menggunakan String greeting = \"Hello, World!\";. Huruf S pada String harus kapital. Opsi C juga merupakan sintaks Java yang valid, tetapi opsi A merupakan cara yang lebih sederhana dan umum."
},
{
  "id": 64,
  "soal": "Program Java untuk implementasi array dua dimensi yang tepat adalah ....",
  "opsi_a": "public class Array2DDemo {<br>    public static void main(String[] args) {<br>        int[][] matrix = new int[3][3];<br>        matrix[0][0] = 1;<br>        matrix[0][1] = 2;<br>        matrix[0][2] = 3;<br>        matrix[1][0] = 4;<br>        matrix[1][1] = 5;<br>        matrix[1][2] = 6;<br>        matrix[2][0] = 7;<br>        matrix[2][1] = 8;<br>        matrix[2][2] = 9;<br><br>        for (int i = 0; i < matrix.length; i++) {<br>            for (int j = 0; j < matrix[i].length; j++) {<br>                System.out.print(matrix[i][j] + \" \");<br>            }<br>            System.out.println();<br>        }<br>    }<br>}",
  "opsi_b": "Menggunakan kondisi perulangan i <= matrix.length dan j <= matrix[i].length.",
  "opsi_c": "Menginisialisasi array dua dimensi secara langsung menggunakan nilai {1, 2, 3}, {4, 5, 6}, dan {7, 8, 9}.",
  "opsi_d": "Deklarasi array menggunakan tipe data yang tidak sesuai.",
  "jawaban": "A",
  "rationale": "Opsi A mengimplementasikan array dua dimensi berukuran 3x3, mengisi seluruh elemen, dan menampilkannya menggunakan nested loop dengan batas indeks yang benar."
},
{
  "id": 65,
  "soal": "Apa yang dimaksud dengan array dua dimensi dalam pemrograman Java adalah ....",
  "opsi_a": "Array dua dimensi adalah array yang menyimpan elemen-elemen dengan tipe data yang berbeda-beda dalam satu variabel.",
  "opsi_b": "Array dua dimensi adalah array yang menyimpan kumpulan elemen dengan tipe data yang sama dalam bentuk tabel atau matriks, diakses menggunakan dua indeks.",
  "opsi_c": "Array dua dimensi adalah array yang hanya dapat menyimpan satu nilai dalam satu elemen dan tidak mendukung akses menggunakan indeks.",
  "opsi_d": "Array dua dimensi adalah array yang digunakan untuk menyimpan data dalam format teks dan tidak dapat menyimpan angka atau tipe data lain.",
  "jawaban": "B",
  "rationale": "Array dua dimensi menyimpan kumpulan elemen dengan tipe data yang sama dalam bentuk baris dan kolom. Setiap elemen diakses menggunakan dua indeks, yaitu indeks baris dan indeks kolom."
},
{
  "id": 66,
  "soal": "Fungsi dari method binarySearch() dalam Java adalah ....",
  "opsi_a": "Untuk mengurutkan elemen-elemen dalam array atau koleksi secara otomatis.",
  "opsi_b": "Untuk mencari posisi indeks dari elemen tertentu dalam array yang sudah diurutkan.",
  "opsi_c": "Untuk menambahkan elemen baru ke dalam array atau koleksi pada posisi tertentu.",
  "opsi_d": "Untuk menghapus elemen tertentu dari array atau koleksi berdasarkan nilai.",
  "jawaban": "B",
  "rationale": "Method binarySearch() digunakan untuk mencari elemen pada array yang sudah diurutkan dan mengembalikan posisi indeks elemen tersebut jika ditemukan."
},
{
  "id": 67,
  "soal": "Program Java menggunakan return untuk mengembalikan umur dari sebuah method, berikut yang tepat adalah ....",
  "opsi_a": "public int getAge() {<br>    int age = 25;<br>    return age;<br>}",
  "opsi_b": "public void getAge() {<br>    int age = 25;<br>    return age;<br>}",
  "opsi_c": "public int getAge() {<br>    return \"25\";<br>}",
  "opsi_d": "public void getAge() {<br>    return;<br>}",
  "jawaban": "A",
  "rationale": "Method menggunakan tipe int karena mengembalikan nilai berupa bilangan bulat. Variabel age berisi 25, kemudian return age mengembalikan nilai tersebut."
},
{
  "id": 68,
  "soal": "Dengan pemrograman Java, jika Anda ingin menampilkan tulisan \"selamat kamu lulus ujian matematika\" hanya jika nilai matematika lebih dari 70, maka struktur if yang paling tepat adalah ....",
  "opsi_a": "if (nilai <= 70) {<br>    System.out.println(\"selamat kamu lulus ujian matematika\");<br>}",
  "opsi_b": "if (nilai > 70) {<br>    System.out.println(\"selamat kamu lulus ujian matematika\");<br>}",
  "opsi_c": "if (nilai < 70) {<br>    System.out.println(\"selamat kamu lulus ujian matematika\");<br>} else {<br>    System.out.println(\"kamu tidak lulus ujian matematika\");<br>}",
  "opsi_d": "if (nilai >= 70) {<br>    System.out.println(\"kamu tidak lulus ujian matematika\");<br>} else {<br>    System.out.println(\"selamat kamu lulus ujian matematika\");<br>}",
  "jawaban": "B",
  "rationale": "Operator > berarti lebih dari. Jadi, tulisan kelulusan hanya ditampilkan ketika nilai matematika lebih besar dari 70."
},
{
  "id": 69,
  "soal": "Dalam pemrograman Java, struktur nested if yang benar untuk menentukan apakah sebuah bilangan genap atau ganjil adalah ....",
  "opsi_a": "if (bilangan % 2 == 0) {<br>    System.out.println(\"Bilangan genap\");<br>} else {<br>    if (bilangan % 2 == 0) {<br>        System.out.println(\"Bilangan ganjil\");<br>    }<br>}",
  "opsi_b": "if (bilangan % 2 == 0) {<br>    System.out.println(\"Bilangan genap\");<br>} else {<br>    if (bilangan % 2 != 0) {<br>        System.out.println(\"Bilangan ganjil\");<br>    }<br>}",
  "opsi_c": "if (bilangan % 2 != 0) {<br>    System.out.println(\"Bilangan ganjil\");<br>} else {<br>    if (bilangan % 2 == 0) {<br>        System.out.println(\"Bilangan ganjil\");<br>    }<br>}",
  "opsi_d": "if (bilangan % 2 != 0) {<br>    System.out.println(\"Bilangan ganjil\");<br>} else {<br>    if (bilangan % 2 != 0) {<br>        System.out.println(\"Bilangan genap\");<br>    }<br>}",
  "jawaban": "B",
  "rationale": "Bilangan genap memiliki sisa bagi 0 jika dibagi 2 (bilangan % 2 == 0). Jika tidak, bilangan tersebut ganjil (bilangan % 2 != 0)."
},
{
  "id": 70,
  "soal": "Pilihan default pada struktur switch-case dalam pemrograman Java berfungsi untuk ....",
  "opsi_a": "Menentukan nilai default jika semua kasus (case) diabaikan",
  "opsi_b": "Menghentikan eksekusi dari switch-case dan melanjutkan ke case berikutnya",
  "opsi_c": "Menangani kasus yang tidak cocok dengan nilai-nilai yang ada pada setiap case",
  "opsi_d": "Menentukan aksi default jika nilai switch adalah null",
  "jawaban": "C",
  "rationale": "Bagian default dijalankan ketika nilai pada switch tidak cocok dengan satu pun nilai case yang tersedia."
},
{
  "id": 71,
  "soal": "Dalam pemrograman Java, Anda ingin menggunakan struktur for loop dengan increment i++ untuk mencetak angka dari 1 hingga 5. Manakah dari pilihan berikut ini yang merupakan struktur for loop paling tepat untuk mencapai tujuan tersebut adalah ....",
  "opsi_a": "for (int i = 1; i <= 5; i--) {<br>    System.out.println(i);<br>}",
  "opsi_b": "for (int i = 1; i < 5; i++) {<br>    System.out.println(i);<br>}",
  "opsi_c": "for (int i = 0; i < 5; i++) {<br>    System.out.println(i);<br>}",
  "opsi_d": "for (int i = 1; i <= 5; i++) {<br>    System.out.println(i);<br>}",
  "jawaban": "D",
  "rationale": "Perulangan dimulai dari i = 1, berjalan selama i <= 5, dan bertambah satu setiap putaran menggunakan i++. Dengan demikian, angka 1 sampai 5 tercetak."
},
{
  "id": 72,
  "soal": "Dalam pemrograman Java, terdapat berbagai cara untuk menulis struktur while loop. Manakah dari pilihan berikut ini yang merupakan struktur while loop yang paling tepat untuk menampilkan angka dari 1 hingga 5 adalah ....",
  "opsi_a": "int i = 1;<br>while (i < 6) {<br>    System.out.println(i);<br>}",
  "opsi_b": "int i = 1;<br>while (i < 5) {<br>    System.out.println(i);<br>    i++;<br>}",
  "opsi_c": "int i = 0;<br>while (i <= 5) {<br>    System.out.println(i);<br>    i++;<br>}",
  "opsi_d": "int i = 1;<br>while (i <= 5) {<br>    System.out.println(i);<br>    i++;<br>}",
  "jawaban": "D",
  "rationale": "Perulangan dimulai dari 1 dan berjalan selama i <= 5. Perintah i++ menambah nilai i satu angka setiap putaran, sehingga menghasilkan angka 1, 2, 3, 4, dan 5."
},
{
  "id": 73,
  "soal": "Pengertian UML pada Pemrograman Berorientasi Objek (PBO) adalah ....",
  "opsi_a": "Unified Modeling Language, sebuah bahasa standar untuk mendokumentasikan, merancang, dan menganalisis sistem perangkat lunak dengan fokus pada struktur dan interaksi objek",
  "opsi_b": "Universal Modeling Language, sebuah bahasa yang digunakan untuk mendefinisikan berbagai jenis algoritma dalam pemrograman berorientasi objek",
  "opsi_c": "Unified Markup Language, yang digunakan untuk mengatur data dan dokumentasi dalam format markup yang dapat diproses oleh berbagai bahasa pemrograman",
  "opsi_d": "Uniform Modeling Language, sebuah sistem untuk mengelola database dan struktur data dalam pengembangan perangkat lunak",
  "jawaban": "A",
  "rationale": "UML merupakan singkatan dari Unified Modeling Language, yaitu bahasa pemodelan standar yang digunakan untuk menggambarkan, merancang, dan mendokumentasikan sistem perangkat lunak."
},
{
  "id": 74,
  "soal": "Beberapa CASE yang digunakan oleh profesional menggunakan UML, antaranya, kecuali....",
  "opsi_a": "Sybase Power Designer",
  "opsi_b": "Rational Rose",
  "opsi_c": "CorelDRAW",
  "opsi_d": "Microsoft Visio",
  "jawaban": "C",
  "rationale": "CorelDRAW merupakan aplikasi desain grafis untuk membuat ilustrasi dan desain visual, bukan perangkat CASE untuk pemodelan UML."
},
{
  "id": 75,
  "soal": "Pernyataan berikut tentang dependency pada UML yang paling tepat adalah ....",
  "opsi_a": "Dependency menunjukkan bahwa satu kelas (klien) memerlukan kelas lain (penyedia) untuk melakukan fungsinya, dan hubungan ini bersifat jangka panjang dan permanen",
  "opsi_b": "Dependency menggambarkan hubungan antara dua elemen di mana satu elemen (klien) menggunakan atau bergantung pada elemen lain (penyedia) untuk fungsi tertentu, dan hubungan ini bersifat sementara atau tidak permanen",
  "opsi_c": "Dependency adalah hubungan antara objek di mana satu objek memengaruhi atau mengubah keadaan objek lain secara langsung",
  "opsi_d": "Dependency menggambarkan hubungan di mana dua elemen saling memiliki dan tidak dapat ada secara terpisah",
  "jawaban": "B",
  "rationale": "Dependency merupakan hubungan ketergantungan ketika satu elemen (klien) menggunakan elemen lain (penyedia). Hubungan ini bersifat sementara atau tidak permanen."
},
{
  "id": 76,
  "soal": "Bentuk penulisan kelas abstrak pada contoh coding pemrograman Java yang benar adalah ....",
  "opsi_a": "public class MyClass {<br>    public abstract void myMethod();<br>}",
  "opsi_b": "public abstract class MyClass {<br>    public void myMethod() {<br>        // Implementasi<br>    }<br>}",
  "opsi_c": "public abstract class MyClass {<br>    public abstract void myMethod();<br>}",
  "opsi_d": "public class MyClass {<br>    public void myMethod() {<br>        // Implementasi<br>    }<br>}",
  "jawaban": "C",
  "rationale": "Kelas abstrak menggunakan kata kunci abstract pada deklarasi class. Method abstrak juga menggunakan kata kunci abstract dan diakhiri tanda titik koma tanpa isi atau implementasi."
},
{
  "id": 77,
  "soal": "Salah satu istilah pada inheritance adalah Method Overriding, yang artinya adalah ....",
  "opsi_a": "Keyword yang harus ditambahkan pada definisi class yang menjadi subclass",
  "opsi_b": "Mendefinisikan kembali method yang sama",
  "opsi_c": "Class anak atau turunan secara hierarki dari superclass",
  "opsi_d": "Superclass yang menunjukkan hierarki class",
  "jawaban": "B",
  "rationale": "Method Overriding adalah proses mendefinisikan kembali method milik superclass di dalam subclass dengan nama dan parameter yang sama."
},
{
  "id": 78,
  "soal": "Berikut keuntungan menggunakan inheritance pada pemrograman Java, kecuali ....",
  "opsi_a": "Subclass menyediakan state/behavior spesifik yang membedakan dengan superclass",
  "opsi_b": "Programmer Java dapat mendefinisikan superclass khusus yang generic",
  "opsi_c": "Programmer Java dapat menggunakan ulang source code dari superclass yang telah ada",
  "opsi_d": "Dapat digunakan untuk menduplikasi kode program dengan fitur code reuse",
  "jawaban": "D",
  "rationale": "Inheritance bertujuan menggunakan kembali kode (code reuse), bukan menduplikasi kode program. Dengan inheritance, subclass dapat mewarisi atribut dan method dari superclass."
},
{
  "id": 79,
  "soal": "Encapsulation pada pemrograman berorientasi objek menggunakan Java disebut juga dengan ....",
  "opsi_a": "Penyembunyian data dengan membungkus seluruh member dari kelas tersebut sehingga nilainya tidak dapat diubah sembarangan dan menyelipkan proses bisnis di dalamnya",
  "opsi_b": "Proses mewarisi atribut dan metode dari kelas induk ke kelas turunan",
  "opsi_c": "Menyimpan data dalam bentuk variabel statis di seluruh instance kelas",
  "opsi_d": "Kemampuan untuk mendeklarasikan metode dengan nama yang sama tetapi parameter yang berbeda dalam kelas yang sama",
  "jawaban": "A",
  "rationale": "Encapsulation adalah konsep menyembunyikan dan melindungi data dengan membungkus atribut serta method dalam sebuah kelas. Akses terhadap data diatur melalui method seperti getter dan setter."
},
{
  "id": 80,
  "soal": "Berikut pernyataan yang tepat tentang Polymorphism, kecuali ....",
  "opsi_a": "Polymorphism adalah kemampuan dari sebuah objek untuk memperbolehkan mengambil beberapa bentuk yang berbeda",
  "opsi_b": "Polymorphism adalah kemampuan objek mengungkap banyak hal melalui suatu cara yang sama",
  "opsi_c": "Polymorphism mengizinkan class induk untuk mendefinisikan sebuah metode general untuk semua class turunannya",
  "opsi_d": "Polymorphism disebut juga dengan banyak interface",
  "jawaban": "D",
  "rationale": "Polymorphism berarti banyak bentuk (many forms), yaitu kemampuan objek memiliki bentuk atau perilaku yang berbeda. Istilah tersebut bukan berarti banyak interface."
},
{
  "id": 81,
  "soal": "Perhatikan sintaks berikut:<br>finally {<br>    System.out.println(\"Terimakasih telah menjalankan program\");<br>}<br>Potongan program Java tersebut disebut dengan ....",
  "opsi_a": "Try",
  "opsi_b": "Catch",
  "opsi_c": "Finally",
  "opsi_d": "Throw",
  "jawaban": "C",
  "rationale": "Finally merupakan blok dalam exception handling Java yang digunakan untuk menjalankan kode setelah blok try-catch selesai, baik terjadi exception maupun tidak."
},
{
  "id": 82,
  "soal": "Komponen Utama GUI Java adalah JFC (Java Fundamental Class), yang terdiri dari beberapa komponen antara lain, kecuali ....",
  "opsi_a": "Koordinata GUI",
  "opsi_b": "AWT (Abstract Windows Toolkit)",
  "opsi_c": "New Project",
  "opsi_d": "Event Handler",
  "jawaban": "C",
  "rationale": "New Project merupakan menu atau perintah untuk membuat proyek baru pada IDE, bukan komponen GUI Java."
},
{
  "id": 83,
  "soal": "Komponen yang berfungsi sebagai layer utama (main window) untuk menjalankan Java disebut dengan ....",
  "opsi_a": "class GUI extends JFrame",
  "opsi_b": "Import javax.swing",
  "opsi_c": "JRadioButton",
  "opsi_d": "JLabel",
  "jawaban": "A",
  "rationale": "JFrame merupakan komponen Swing yang digunakan sebagai jendela utama (main window) dalam aplikasi GUI Java. Class dapat menggunakan extends JFrame untuk mewarisi fungsi JFrame."
},
{
  "id": 84,
  "soal": "Program Java setelah dibuat akan menyimpan data yang disimpan pada ....",
  "opsi_a": "MySQL",
  "opsi_b": "RAM",
  "opsi_c": "MySQLlite",
  "opsi_d": "CRUD",
  "jawaban": "B",
  "rationale": "RAM (Random Access Memory) merupakan tempat penyimpanan sementara data ketika program Java sedang dijalankan. Data di RAM bersifat sementara dan dapat hilang ketika program atau komputer dimatikan."
},
{
  "id": 85,
  "soal": "Komponen yang digunakan untuk CRUD Java adalah sebagai berikut, kecuali ....",
  "opsi_a": "import java.io.BufferedReader",
  "opsi_b": "import java.io.InputStreamReader",
  "opsi_c": "import java.io.DriverManager",
  "opsi_d": "import java.io.String",
  "jawaban": "D",
  "rationale": "String berada pada package java.lang sehingga tidak perlu diimpor secara manual. DriverManager juga bukan bagian dari java.io, melainkan java.sql. Oleh karena itu, opsi C dan D sama-sama tidak tepat."
},

]
  

];

let currentQuestionIndex = 0;
let correctCount = 0;
let userAnswers = {};
let answeredQuestions = {};

const totalQuestions = dataSoal.length;
const quizContainer = document.getElementById("quiz-container");
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const questionImage = document.getElementById("question-image");
const optionsArea = document.getElementById("options-area");
const nextBtn = document.getElementById("next-btn");
const feedbackArea = document.getElementById("feedback-area");
const scoreDisplay = document.getElementById("correct-count");

document.getElementById("jumlah-soal").textContent = totalQuestions;

function loadQuestion(index) {
    if (index >= totalQuestions) {
        showFinalResult();
        return;
    }

    currentQuestionIndex = index;
    feedbackArea.style.display = "none";
    feedbackArea.innerHTML = "";

    const question = dataSoal[index];

    questionNumber.textContent = `Soal ${index + 1} dari ${totalQuestions}`;
    questionText.innerHTML = question.soal;

    if (question.gambar) {
        questionImage.src = question.gambar;
        questionImage.style.display = "block";
    } else {
        questionImage.style.display = "none";
    }

    const options = [
        { label: "A", data: question.opsi_a },
        { label: "B", data: question.opsi_b },
        { label: "C", data: question.opsi_c },
        { label: "D", data: question.opsi_d }
    ];

    let optionsHtml = "";

    options.forEach(opt => {
        const isChecked = userAnswers[question.id] === opt.label ? "checked" : "";
        const isDisabled = answeredQuestions[question.id] ? "disabled" : "";

        let optionContent = "";

        if (typeof opt.data === "object") {
            optionContent = `
                <strong>${opt.label}.</strong> ${opt.data.teks}<br>
                <img src="${opt.data.gambar}" class="option-image">
            `;
        } else {
            optionContent = `<strong>${opt.label}.</strong> ${opt.data}`;
        }

        optionsHtml += `
            <input type="radio" 
                id="q${question.id}_${opt.label}" 
                name="q${question.id}" 
                value="${opt.label}" 
                ${isChecked} 
                ${isDisabled}
                onclick="handleAnswer(${question.id}, '${opt.label}')">

            <label for="q${question.id}_${opt.label}" 
                class="option-label" 
                id="label_q${question.id}_${opt.label}">
                ${optionContent}
            </label>
        `;
    });

    optionsArea.innerHTML = optionsHtml;
    nextBtn.disabled = !answeredQuestions[question.id];

    if (answeredQuestions[question.id]) {
        showFeedbackAndHighlight(question, userAnswers[question.id]);
    }
}

function handleAnswer(questionId, selectedOption) {
    if (answeredQuestions[questionId]) return;

    userAnswers[questionId] = selectedOption;
    answeredQuestions[questionId] = true;

    const question = dataSoal.find(q => q.id === questionId);

    if (selectedOption === question.jawaban) {
        correctCount++;
    }

    scoreDisplay.textContent = correctCount;

    showFeedbackAndHighlight(question, selectedOption);

    document.getElementsByName(`q${questionId}`).forEach(radio => {
        radio.disabled = true;
    });

    nextBtn.disabled = false;
}

function showFeedbackAndHighlight(question, selectedOption) {
    const isCorrect = selectedOption === question.jawaban;

    feedbackArea.style.display = "block";
    feedbackArea.className = isCorrect 
        ? "feedback-correct" 
        : "feedback-incorrect";

    feedbackArea.innerHTML = `
        <h3>${isCorrect ? "Selamat, Jawaban Anda Benar!" : "Maaf, Jawaban Anda Salah."}</h3>
        <p>Jawaban yang benar adalah <strong>${question.jawaban}</strong>.</p>
        <h4>Pembahasan:</h4>
        <p>${question.rationale}</p>
    `;

    document.getElementsByName(`q${question.id}`).forEach(radio => {
        const label = document.getElementById(`label_q${question.id}_${radio.value}`);
        label.classList.add("option-answered");
    });

    const correctLabel = document.getElementById(`label_q${question.id}_${question.jawaban}`);
    correctLabel.classList.add("correct-option");

    if (!isCorrect) {
        const wrongLabel = document.getElementById(`label_q${question.id}_${selectedOption}`);
        wrongLabel.classList.add("incorrect-option");
    }
}

function nextQuestion() {
    loadQuestion(currentQuestionIndex + 1);
}

function showFinalResult() {
    quizContainer.style.display = "none";

    const resultArea = document.getElementById("final-result-area");
    resultArea.style.display = "block";

    document.getElementById("total-questions").textContent = totalQuestions;
    document.getElementById("final-correct-answers").textContent = correctCount;
    document.getElementById("final-score").textContent = correctCount;
}

window.onload = function() {
    if (totalQuestions > 0) {
        loadQuestion(currentQuestionIndex);
    }
};