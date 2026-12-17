from flask import Flask, render_template

app = Flask(
    __name__,
    template_folder="sayfalar",
    static_folder="tasarim"
)


@app.route("/")
def giris():
    return render_template("giris.html")


@app.route("/panel")
def panel():
    return render_template("panel.html")


@app.route("/hastalar")
def hastalar():
    return render_template("hastalar.html")


@app.route("/doktorlar")
def doktorlar():
    return render_template("doktorlar.html")


@app.route("/klinikler")
def klinikler():
    return render_template("klinikler.html")


@app.route("/uzmanliklar")
def uzmanliklar():
    return render_template("uzmanliklar.html")


@app.route("/randevular")
def randevular():
    return render_template("randevular.html")


@app.route("/ameliyatlar")
def ameliyatlar():
    return render_template("ameliyatlar.html")

@app.route("/ilaclar")
def ilaclar():
    return render_template("ilaclar.html")

@app.route("/receteler")
def receteler():
    return render_template("receteler.html")

@app.route("/yataklar")
def yataklar():
    return render_template("yataklar.html")

@app.route("/laboratuvar")
def laboratuvar():
    return render_template("laboratuvar.html")

@app.route("/faturalar")
def faturalar():
    return render_template("faturalar.html")

@app.route("/sigortalar")
def sigortalar():
    return render_template("sigortalar.html")

@app.route("/kullanicilar")
def kullanicilar():
    return render_template("kullanicilar.html")



if __name__ == "__main__":
    app.run(debug=True)