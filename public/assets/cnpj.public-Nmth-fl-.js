const a = n => n.replace(/\D/g, "");

function t(n, r) {
  return {
    ok: !0,
    data: {
      cnpj: r,
      razao_social: "Contribuinte",
      endereco: {},
    },
    warning: n,
  };
}

async function s(n) {
  const r = a(n.cnpj);
  if (r.length !== 14) return { ok: !1, error: "CNPJ inválido — informe 14 dígitos." };

  let o;
  try {
    o = await fetch(`/api/cnpj.php?cnpj=${encodeURIComponent(r)}`, {
      headers: { Accept: "application/json" },
    });
  } catch {
    return t("Serviço de consulta indisponível.", r);
  }

  const e = await o.text();
  let c = null;
  try {
    c = JSON.parse(e);
  } catch {
    return t(`Falha na consulta (${o.status}).`, r);
  }

  if (o.ok && c?.ok !== !1 && c?.data) return c;
  if (c?.ok === !1) return t(c.error || `Falha na consulta (${o.status}).`, r);
  return t(`Falha na consulta (${o.status}).`, r);
}

export { s as consultarCnpjPublic };
