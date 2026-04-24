"use client";

import { useState } from "react";

type Sexo = "masculino" | "feminino";

interface Resultado {
  imc: number;
  classificacao: string;
  cor: string;
  pesoIdealMin: number;
  pesoIdealMax: number;
}

function classificarIMC(imc: number): { classificacao: string; cor: string } {
  if (imc < 18.5)
    return { classificacao: "Abaixo do peso", cor: "text-yellow-500" };
  if (imc < 24.9)
    return { classificacao: "Peso normal", cor: "text-green-500" };
  if (imc < 29.9)
    return { classificacao: "Sobrepeso", cor: "text-yellow-600" };
  if (imc < 34.9)
    return { classificacao: "Obesidade grau I", cor: "text-orange-500" };
  if (imc < 39.9)
    return { classificacao: "Obesidade grau II", cor: "text-red-500" };
  return { classificacao: "Obesidade grau III", cor: "text-red-700" };
}

export default function Home() {
  const [altura, setAltura] = useState("");
  const [peso, setPeso] = useState("");
  const [sexo, setSexo] = useState<Sexo>("feminino");
  const [resultado, setResultado] = useState<Resultado | null>(null);
  const [erro, setErro] = useState("");

  function calcular() {
    setErro("");

    const alturaCm = parseFloat(altura.replace(",", "."));
    const pesoKg = parseFloat(peso.replace(",", "."));

    if (!altura || !peso || isNaN(alturaCm) || isNaN(pesoKg)) {
      setErro("Preencha todos os campos com valores válidos.");
      return;
    }

    if (alturaCm <= 0 || alturaCm > 250) {
      setErro("Altura inválida. Digite um valor entre 1 e 250 cm.");
      return;
    }

    if (pesoKg <= 0 || pesoKg > 500) {
      setErro("Peso inválido. Digite um valor entre 1 e 500 kg.");
      return;
    }

    const alturaMetros = alturaCm / 100;
    const imc = pesoKg / (alturaMetros * alturaMetros);
    const imcArredondado = Math.round(imc * 100) / 100;

    const { classificacao, cor } = classificarIMC(imcArredondado);

    // Fórmula de Lorentz para peso ideal
    const alturaCmNum = alturaCm;
    let pesoIdealMin: number;
    let pesoIdealMax: number;

    if (sexo === "feminino") {
      pesoIdealMin = (alturaCmNum - 100) - ((alturaCmNum - 150) / 2);
      pesoIdealMax = (alturaCmNum - 100) - ((alturaCmNum - 150) / 4);
    } else {
      pesoIdealMin = (alturaCmNum - 100) - ((alturaCmNum - 150) / 4);
      pesoIdealMax = (alturaCmNum - 100) - ((alturaCmNum - 150) / 2.5);
    }

    setResultado({
      imc: imcArredondado,
      classificacao,
      cor,
      pesoIdealMin: Math.round(pesoIdealMin * 100) / 100,
      pesoIdealMax: Math.round(pesoIdealMax * 100) / 100,
    });
  }

  function limpar() {
    setAltura("");
    setPeso("");
    setResultado(null);
    setErro("");
  }

  function getBarraProgresso(imc: number) {
    // Mapeia o IMC para uma posição na barra (0 a 100%)
    // IMC saudável: 18.5 a 24.9
    if (imc < 15) return 0;
    if (imc > 40) return 100;
    return ((imc - 15) / (40 - 15)) * 100;
  }

  return (
    <div className="mx-auto flex min-h-screen max-w-md flex-col px-5 py-8 sm:max-w-lg sm:px-6 sm:py-12">
      {/* Header */}
      <header className="mb-8 text-center">
        <h1 className="text-3xl font-bold text-gray-800 sm:text-4xl">
          Calculadora de IMC
        </h1>
        <p className="mt-2 text-sm text-gray-500 sm:text-base">
          Descubra seu Índice de Massa Corporal
        </p>
      </header>

      {/* Card Principal */}
      <div className="rounded-2xl bg-white p-6 shadow-lg sm:p-8">
        {/* Formulário */}
        <div className="space-y-5">
          {/* Sexo */}
          <div>
            <label className="mb-2 block text-sm font-medium text-gray-700">
              Sexo
            </label>
            <div className="flex gap-3">
              <button
                type="button"
                onClick={() => setSexo("feminino")}
                className={`flex-1 rounded-lg border-2 py-2.5 text-sm font-medium transition-all ${
                  sexo === "feminino"
                    ? "border-pink-400 bg-pink-50 text-pink-600"
                    : "border-gray-200 bg-white text-gray-500 hover:border-gray-300"
                }`}
              >
                Feminino
              </button>
              <button
                type="button"
                onClick={() => setSexo("masculino")}
                className={`flex-1 rounded-lg border-2 py-2.5 text-sm font-medium transition-all ${
                  sexo === "masculino"
                    ? "border-blue-400 bg-blue-50 text-blue-600"
                    : "border-gray-200 bg-white text-gray-500 hover:border-gray-300"
                }`}
              >
                Masculino
              </button>
            </div>
          </div>

          {/* Altura */}
          <div>
            <label
              htmlFor="altura"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Altura (cm)
            </label>
            <input
              id="altura"
              type="number"
              step="0.1"
              placeholder="Ex: 165"
              value={altura}
              onChange={(e) => setAltura(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && calcular()}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-800 outline-none transition-colors focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Peso */}
          <div>
            <label
              htmlFor="peso"
              className="mb-1.5 block text-sm font-medium text-gray-700"
            >
              Peso (kg)
            </label>
            <input
              id="peso"
              type="number"
              step="0.1"
              placeholder="Ex: 65"
              value={peso}
              onChange={(e) => setPeso(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && calcular()}
              className="w-full rounded-lg border border-gray-300 px-4 py-2.5 text-gray-800 outline-none transition-colors focus:border-blue-400 focus:ring-2 focus:ring-blue-100"
            />
          </div>

          {/* Erro */}
          {erro && (
            <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-600">
              {erro}
            </div>
          )}

          {/* Botões */}
          <div className="flex gap-3">
            <button
              onClick={calcular}
              className="flex-1 cursor-pointer rounded-lg bg-blue-600 py-3 font-medium text-white transition-colors hover:bg-blue-700 active:bg-blue-800"
            >
              Calcular
            </button>
            <button
              onClick={limpar}
              className="cursor-pointer rounded-lg border border-gray-300 bg-white px-6 py-3 font-medium text-gray-600 transition-colors hover:bg-gray-50 active:bg-gray-100"
            >
              Limpar
            </button>
          </div>
        </div>

        {/* Resultado */}
        {resultado && (
          <div className="mt-8 space-y-6">
            <hr className="border-gray-200" />

            {/* IMC */}
            <div className="text-center">
              <p className="text-sm text-gray-500">Seu IMC</p>
              <p className="text-5xl font-bold text-gray-800">
                {resultado.imc}
              </p>
              <p className={`mt-1 text-lg font-semibold ${resultado.cor}`}>
                {resultado.classificacao}
              </p>
            </div>

            {/* Barra de Progresso */}
            <div className="space-y-1">
              <div className="relative h-3 w-full overflow-hidden rounded-full bg-gray-200">
                {/* Faixas coloridas de fundo */}
                <div
                  className="absolute left-0 top-0 h-full rounded-l-full"
                  style={{
                    width: `${getBarraProgresso(18.5)}%`,
                    background: "linear-gradient(to right, #EAB308, #22C55E)",
                    opacity: 0.3,
                  }}
                />
                <div
                  className="absolute top-0 h-full"
                  style={{
                    left: `${getBarraProgresso(18.5)}%`,
                    width: `${getBarraProgresso(24.9) - getBarraProgresso(18.5)}%`,
                    background: "#22C55E",
                    opacity: 0.3,
                  }}
                />
                <div
                  className="absolute top-0 h-full rounded-r-full"
                  style={{
                    left: `${getBarraProgresso(24.9)}%`,
                    width: `${100 - getBarraProgresso(24.9)}%`,
                    background: "linear-gradient(to right, #EAB308, #EF4444)",
                    opacity: 0.3,
                  }}
                />
                {/* Marcador do IMC atual */}
                <div
                  className="absolute top-1/2 h-5 w-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-white bg-blue-600 shadow-md transition-all"
                  style={{ left: `${getBarraProgresso(resultado.imc)}%` }}
                />
              </div>
              <div className="flex justify-between text-xs text-gray-400">
                <span>15</span>
                <span>18.5</span>
                <span>24.9</span>
                <span>30</span>
                <span>40+</span>
              </div>
            </div>

            {/* Peso Ideal */}
            <div className="rounded-xl bg-blue-50 p-4 text-center">
              <p className="text-sm text-blue-600">Peso ideal para sua altura</p>
              <p className="mt-1 text-xl font-bold text-blue-700">
                {resultado.pesoIdealMin} kg — {resultado.pesoIdealMax} kg
              </p>
            </div>

            {/* Tabela de Classificação */}
            <details className="group">
              <summary className="cursor-pointer text-sm font-medium text-gray-500 transition-colors hover:text-gray-700">
                Ver tabela de classificação
              </summary>
              <div className="mt-3 overflow-hidden rounded-lg border border-gray-200">
                <table className="w-full text-left text-sm">
                  <thead>
                    <tr className="bg-gray-50">
                      <th className="px-4 py-2 font-medium text-gray-600">IMC</th>
                      <th className="px-4 py-2 font-medium text-gray-600">
                        Classificação
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {[
                      { imc: "Menor que 18,5", label: "Abaixo do peso" },
                      { imc: "18,5 — 24,9", label: "Peso normal" },
                      { imc: "25 — 29,9", label: "Sobrepeso" },
                      { imc: "30 — 34,9", label: "Obesidade grau I" },
                      { imc: "35 — 39,9", label: "Obesidade grau II" },
                      { imc: "Acima de 40", label: "Obesidade grau III" },
                    ].map((row) => (
                      <tr key={row.imc}>
                        <td className="px-4 py-2 text-gray-700">{row.imc}</td>
                        <td className="px-4 py-2 text-gray-700">{row.label}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </details>
          </div>
        )}
      </div>

      {/* Footer */}
      <footer className="mt-auto pt-8 text-center text-xs text-gray-400">
        <p>Consulte um profissional de saúde para uma avaliação completa.</p>
      </footer>
    </div>
  );
}
