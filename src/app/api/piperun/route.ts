import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const { nome, email, tel, empresa, mensagem, origin } = await request.json();

  // --- Validação de Entrada ---
  if (!nome || !email || !tel || !empresa) {
    return NextResponse.json(
      { message: "Missing required fields" },
      { status: 400 },
    );
  }

  // const piperunHash = process.env.PIPERUN_API_KEY;
  const piperunHash = "d92d2fea-58fc-4b02-a01f-baf24896f819";

  if (!piperunHash) {
    console.error("Missing Piperun HASH in environment variables.");
    return NextResponse.json(
      { message: "Server configuration error." },
      { status: 500 },
    );
  }

  const piperunApiUrl = `https://app.pipe.run/webservice/integradorJson?hash=${piperunHash}`;
  console.log("Piperun API URL:", piperunApiUrl);

  // --- Mapeamento de Dados para o Piperun (Ajuste conforme necessário) ---
  const leadData = {
    leads: [
      {
        id: email,
        team_id: 0,
        user_id: 0,
        name: nome,
        company: empresa,
        personal_phone: tel,
        email:email,
        // contacts: [
        //   {
        //     id: 0,
        //     name: nome,
        //     email: email,
        //     personal_phone: tel,
        //   },
        // ],
        custom_fields: {
          mensagem: mensagem,
        },
        origin: origin || "Website",
      },
    ],
  };

  try {
    const response = await fetch(piperunApiUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(leadData),
    });

    if (!response.ok) {
      // Tenta extrair a mensagem de erro da API do Piperun
      const errorData = await response.json();
      console.error("Piperun API Error:", errorData);
      return NextResponse.json(
        { message: "Failed to send lead to Piperun.", details: errorData },
        { status: response.status },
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
      { message: "An unexpected error occurred." },
      { status: 500 },
    );
  }
}
