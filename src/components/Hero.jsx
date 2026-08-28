function Hero() {
  return (
    <section
      className="hero"
      style={{
        backgroundImage:
          "url('https://lh3.googleusercontent.com/aida-public/AB6AXuAb7M3mnbC72eC2ABMk8BgybHVzjHNk02hbtx_Ew1v7noB8DdAe025sHx3eLQup7djTEJXwJaTOE704ckD_7NA0L3cy2v5vTTYXy-GAsCJIU6HiC5XvQ9e48i32UcjqmZQS1p4QsYSFB1_3DfWVinNkI3itO91OMtJ7781iB3C76_XeU0pl69XHoUiN1R7UvyxYBQG63mrblBkvbY9xG8UG34EK2gWSvOcJ6D75-OJWU0phZub0ypfv')",
      }}
    >
      <div className="hero__overlay"></div>
      <div className="hero__content">
        <div className="hero__badge">
          <span className="hero__badge-dot"></span>
          <span>Bienvenido al nuevo portal</span>
        </div>
        <h1 className="hero__title">Conecta, Colabora y Crece en un Solo Espacio.</h1>
        <p className="hero__description">
          Accede a todas las herramientas, recursos y noticias de la empresa en una plataforma
          centralizada y optimizada para tu productividad diaria.
        </p>
        <button className="hero__cta" type="button">
          Explorar Herramientas
          <span className="material-symbols-outlined">arrow_forward</span>
        </button>
      </div>
    </section>
  )
}

export default Hero
