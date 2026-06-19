import { NextResponse } from "next/server";

const RH_EMAIL = "recrutamento@onlinesac.com.br";
const MAX_FILE_SIZE = 5 * 1024 * 1024;

export async function POST(request: Request) {
  const formData = await request.formData();
  const nome = formData.get("nome")?.toString().trim();
  const email = formData.get("email")?.toString().trim();
  const tel = formData.get("tel")?.toString().trim();
  const origin = formData.get("origin")?.toString() || "Trabalhe Conosco";
  const curriculo = formData.get("curriculo");

  if (!nome || !email || !tel) {
    return NextResponse.json({ message: "Preencha nome, e-mail e telefone." }, { status: 400 });
  }

  if (!(curriculo instanceof File) || curriculo.size === 0) {
    return NextResponse.json({ message: "Anexe seu currículo." }, { status: 400 });
  }

  if (curriculo.size > MAX_FILE_SIZE) {
    return NextResponse.json({ message: "O currículo deve ter no máximo 5 MB." }, { status: 400 });
  }

  const piperunHash = process.env.PIPERUN_API_KEY || "d92d2fea-58fc-4b02-a01f-baf24896f819";
  const piperunApiUrl = `https://app.pipe.run/webservice/integradorJson?hash=${piperunHash}`;

  const buffer = Buffer.from(await curriculo.arrayBuffer());
  const curriculoBase64 = buffer.toString("base64");

  const leadData = {
    leads: [
      {
        id: email,
        team_id: 0,
        user_id: 0,
        name: nome,
        company: "Candidato RH",
        personal_phone: tel,
        email,
        custom_fields: {
          destino_rh: RH_EMAIL,
          curriculo_nome: curriculo.name,
          curriculo_tipo: curriculo.type,
          curriculo_base64: curriculoBase64,
        },
        origin,
      },
    ],
  };

  try {
    const response = await fetch(piperunApiUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(leadData),
    });

    if (!response.ok) {
      const errorData = await response.json().catch(() => ({}));
      console.error("Piperun RH Error:", errorData);
      return NextResponse.json(
        { message: "Falha ao enviar currículo. Tente novamente." },
        { status: response.status },
      );
    }

    return NextResponse.json({
      message: "Currículo enviado com sucesso!",
      rhEmail: RH_EMAIL,
    });
  } catch (error) {
    console.error("Error sending curriculum:", error);
    return NextResponse.json({ message: "Erro inesperado ao enviar currículo." }, { status: 500 });
  }
}
