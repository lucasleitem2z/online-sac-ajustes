import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { nome, email, tel, empresa, mensagem, origin } = await request.json();

  if (!nome || !email || !tel || !empresa || !mensagem) {
    return NextResponse.json(
      { message: "Preencha todos os campos obrigatórios." },
      { status: 400 }
    );
  }

  const piperunHash = process.env.PIPERUN_API_KEY;

  if (!piperunHash) {
    console.error("Missing PIPERUN_API_KEY in environment variables.");
    return NextResponse.json(
      { message: "Erro de configuração do servidor." },
      { status: 500 }
    );
  }

  const piperunApiUrl = `https://app.pipe.run/webservice/integradorJson?hash=${piperunHash}`;

  const leadData = {
    leads: [
      {
        id: email,
        team_id: 0,
        user_id: 0,
        name: nome,
        company: empresa,
        personal_phone: tel,
        email,
        custom_fields: {
          mensagem,
        },
        origin: origin || "Website",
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
      const errorData = await response.json();
      console.error("Piperun API Error:", errorData);
      return NextResponse.json(
        { message: "Falha ao registrar contato. Tente novamente.", details: errorData },
        { status: response.status }
      );
    }

    const responseData = await response.json();
    return NextResponse.json({
      message: "Lead created successfully!",
      data: responseData,
    });
  } catch (error) {
    console.error("Error sending lead to Piperun:", error);
    return NextResponse.json(
      { message: "Erro inesperado. Tente novamente." },
      { status: 500 }
    );
  }
}
