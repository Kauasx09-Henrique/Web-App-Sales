import { Link } from 'react-router-dom';
import Fill from '../components/Fill.jsx';
import LegalPage from '../components/LegalPage.jsx';

const sections = [
  {
    id: 'aceite',
    title: 'Aceite',
    body: (
      <p>
        Ao criar uma conta ou usar o aplicativo Sales Barbearia, você concorda com estes termos e com a{' '}
        <Link to="/privacidade">Política de privacidade</Link>. O app é oferecido por{' '}
        <Fill k="razaoSocial" label="razão social" />, CNPJ <Fill k="cnpj" label="CNPJ" />.
      </p>
    ),
  },
  {
    id: 'conta',
    title: 'Sua conta',
    body: (
      <ul>
        <li>Você deve ter 18 anos ou mais e informar dados verdadeiros.</li>
        <li>A senha é pessoal. Não compartilhe com ninguém.</li>
        <li>Você é responsável pelo que for feito com a sua conta.</li>
      </ul>
    ),
  },
  {
    id: 'agendamentos',
    title: 'Agendamentos',
    body: (
      <ul>
        <li>O horário só fica garantido depois que o barbeiro confirma o pedido. Você recebe um aviso no celular.</li>
        <li>Os preços mostrados no app são os praticados na barbearia e podem mudar. Vale o preço exibido na hora do agendamento.</li>
        <li>Se não puder ir, cancele pelo app dentro do prazo exibido na tela de revisão.</li>
        <li>Faltas repetidas sem aviso podem levar à suspensão de novos agendamentos.</li>
      </ul>
    ),
  },
  {
    id: 'pagamento',
    title: 'Pagamento',
    body: (
      <p>
        A forma de pagamento escolhida no app (Pix, crédito ou débito) serve para a barbearia se organizar. O
        pagamento é feito presencialmente, na barbearia.
      </p>
    ),
  },
  {
    id: 'uso',
    title: 'Uso correto',
    body: (
      <p>
        Não é permitido usar o app para fins ilegais, tentar acessar contas de outras pessoas, sobrecarregar o
        sistema ou publicar avaliações ofensivas ou falsas. Podemos remover conteúdo e suspender contas que
        desrespeitem estas regras.
      </p>
    ),
  },
  {
    id: 'disponibilidade',
    title: 'Disponibilidade',
    body: (
      <p>
        Trabalhamos para o app funcionar sempre, mas podem acontecer pausas para manutenção ou falhas fora do
        nosso controle, como queda de internet.
      </p>
    ),
  },
  {
    id: 'encerramento',
    title: 'Encerramento da conta',
    body: (
      <p>
        Você pode excluir sua conta quando quiser, pelo app ou pela página{' '}
        <Link to="/excluir-conta">Excluir conta</Link>.
      </p>
    ),
  },
  {
    id: 'lei',
    title: 'Lei aplicável e contato',
    body: (
      <p>
        Estes termos seguem as leis brasileiras, incluindo o Código de Defesa do Consumidor. Dúvidas:{' '}
        <Fill k="email" label="e-mail" />.
      </p>
    ),
  },
];

export default function Termos() {
  return (
    <LegalPage
      kicker="Termos de uso"
      title="As regras do app, direto ao ponto."
      intro="Estes termos explicam como usar o aplicativo Sales Barbearia: sua conta, os agendamentos, o pagamento e o que não é permitido."
      sections={sections}
    />
  );
}
