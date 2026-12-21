/* Tramaviva · configuración de tu web
   Rellena estos dos datos con los de tu proyecto de Supabase (Project Settings → API).
   Los dos son públicos: están pensados para ir en la web.
   NUNCA pongas aquí la clave «service_role» / «secret» de Supabase ni tu clave de Anthropic. */
window.TV_CONFIG = {
  supabaseUrl: 'https://dqegxtcgfwlqhpsexvoh.supabase.co',
  supabaseKey: 'sb_publishable_GCJnGNDbH0fer6zRwndYdw_v_KiqMjJ',

  /* VERSIÓN DE PRUEBA: quien entra en tu web solo puede crear vídeos de este número de minutos.
     Para quitar la limitación, pon activa: false. */
  prueba: { activa: true, minutos: 1 },

  /* ENLACE DE PAGO: pega aquí el «Payment Link» de Stripe de tu suscripción mensual (ver COMO-VENDER.md).
     Mientras esté vacío, los botones de compra dicen que se abrirá muy pronto. */
  compraUrl: '',

  /* PRECIO AL MES, con IVA incluido, tal como lo pusiste en Stripe. Por ejemplo '19 €'. Vacío: no se enseña. */
  precio: '19 €',

  /* ENLACE PARA GESTIONAR LA SUSCRIPCIÓN: el del portal de clientes de Stripe. Ahí cada persona cambia su tarjeta o se da de baja. */
  gestionarUrl: ''
};
