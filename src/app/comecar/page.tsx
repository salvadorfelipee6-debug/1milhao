import Link from 'next/link'
import { Journey } from '@/components/journey/Journey'
import styles from '@/components/journey/journey.module.css'

export const metadata = { title: 'Seu próximo passo como creator', description: 'Uma jornada gratuita para quem começa hoje, já cria conteúdo ou trabalha com marcas. Pratique, monte seu portfólio e prepare suas entregas na 1M Influencer.' }
export default function StartPage() {
  return <main className={styles.page}><Link className={styles.back} href="/">Voltar ao início</Link><h1>Você tem um próximo passo.</h1><p className={styles.lead}>Não precisa fazer tudo hoje. Encontre o seu momento, faça uma entrega pequena e volte para continuar. Aqui, experiência é o que você pratica, não o número de seguidores.</p><Journey /><section className={styles.weekly}><h2>Uma rotina para continuar criando.</h2><p>Escolha uma ideia no começo da semana, reserve um período para gravar, revise antes de publicar e anote um aprendizado. Na semana seguinte, repita o que ajudou e teste uma mudança. A frequência precisa caber na sua rotina.</p><Link href="/conteudos">Organizar meu calendário de conteúdos</Link><p>Quer estudar antes de praticar? A formação tem 24 aulas abertas com exercícios e materiais. Perfil e comunidade são gratuitos. O espaço pago no mapa é uma escolha separada.</p><Link href="/aprender/tiktok-ugc">Abrir a formação de TikTok e UGC</Link></section></main>
}
