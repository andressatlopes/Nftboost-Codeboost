import { ContainerGrid } from "./container";
import { TitleSection } from "./title-section";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./ui/accordion";

const questions = [
    {
        question: 'O que são NFTs',
        response: 'NFTs (tokens não fungíveis) são ativos digitais únicos registrados em uma blockchain. Eles representam propriedade de itens como artes digitais, músicas, vídeos ou itens colecionáveis, garantindo autenticidade e exclusividade.'
    },
    {
        question: 'Como funciona a compra de NFTs em seu site?',
        response: 'Para comprar um NFT, você precisa conectar uma carteira digital (como MetaMask), escolher o NFT desejado e confirmar a transação. O pagamento geralmente é feito com criptomoedas, como Ethereum.'
    },
    {
        question: 'Como posso vender meus próprios NFTs?',
        response: 'Você pode criar (mintar) seu NFT fazendo upload do arquivo digital na plataforma, definir preço ou leilão e publicar. Após isso, outros usuários poderão comprar diretamente do seu perfil.'
    },
    {
        question: 'Os NFTs são seguros e autênticos?',
        response: 'Sim, os NFTs são armazenados em blockchain, o que garante transparência e autenticidade. Cada NFT possui um registro único que comprova sua originalidade e histórico de propriedade.'
    },
    {
        question: 'Quais são as taxas envolvidas na compra e venda de NFTs em seu site?',
        response: 'As taxas podem incluir a taxa de transação da blockchain (gas fee) e uma comissão da plataforma sobre a venda. Esses valores podem variar dependendo da rede utilizada e da demanda no momento.'
    }
]

export function SectionQuestions() {
    return (
        <section className="pt-10 desktop:pt-28">
            <ContainerGrid>
                <TitleSection
                    subtitle='Desvendando os Mistérios dos NFTs'
                    title='Perguntas frequentes'
                />
                <div>
                    <Accordion
                        type="single"
                        collapsible
                        defaultValue="shipping"
                        className="w-full"
                        >
                            {
                                questions.map(({question, response},index) => (
                                     <AccordionItem key ={index} value={`question-${index}`}>
                                        <AccordionTrigger>{question}</AccordionTrigger>
                                        <AccordionContent>
                                            {response}
                                        </AccordionContent>
                                    </AccordionItem>
                                ))
                            }
                    </Accordion>
                </div>
            </ContainerGrid>
        </section>
    )
}