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


if __name__ == "__main__":
    app.run(debug=True) 