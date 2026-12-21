const standardDescription = 'Cabo elétrico para instalações fixas em baixa tensão, residenciais, comerciais e industriais, em circuitos alimentadores e de distribuição. Sua flexibilidade facilita a instalação. Também pode ser usado em ligações internas de painéis, quadros e cubículos e em outras aplicações que necessitem de cabos flexíveis.';
const flexsilDescription = 'Recomendado para instalações internas e fixas em circuitos de força, iluminação, comandos e sinalizações, em construções residenciais, comerciais e industriais. Sua boa flexibilidade facilita a instalação e o manuseio.';

const catalogRows = [
  ['Cabo Flexível 1,5MM 100 Metros Azul SIL Fios',164.9,'https://carajas.vtexassets.com/arquivos/ids/26603203/carjas-s3-ecommerce-carajasonline-7897381600553_1.jpg?v=638719070795300000','24023','https://www.carajas.com.br/cabo-flexivel-1-5mm-100-metros-azul-sil-fios-500224080/p'],
  ['Cabo Flexível 1,5MM 100 Metros Vermelho SIL Fios',164.9,'https://carajas.vtexassets.com/arquivos/ids/26603207/carjas-s3-ecommerce-carajasonline-7897381600591_1.jpg?v=638719070794370000','18896','https://www.carajas.com.br/cabo-flexivel-1-5mm-100-metros-vermelho-sil-fios-500225109/p'],
  ['Cabo Flexível 1,5MM 100 Metros Branco SIL Fios',164.9,'https://carajas.vtexassets.com/arquivos/ids/26603204/carjas-s3-ecommerce-carajasonline-7897381600560_1.jpg?v=638719070794830000','18899','https://www.carajas.com.br/cabo-flexivel-1-5mm-100-metros-branco-sil-fios-500225117/p'],
  ['Cabo Flexível 2,5MM 50 Metros Preto SIL Fios',139.9,'https://carajas.vtexassets.com/arquivos/ids/26603240/carjas-s3-ecommerce-carajasonline-7897381604438_1.jpg?v=638719070882300000','24032','https://www.carajas.com.br/cabo-flexivel-2-5mm-50-metros-preto-sil-fios-500224978/p'],
  ['Cabo Flexível 4MM 50 Metros Verde SIL Fios',229.9,'https://carajas.vtexassets.com/arquivos/ids/26603244/carjas-s3-ecommerce-carajasonline-7897381604490_1.jpg?v=638719070884030000','24034','https://www.carajas.com.br/cabo-flexivel-4mm-50-metros-verde-sil-fios-500224420/p'],
  ['Cabo Flexível 4MM 50 Metros Azul SIL Fios',229.9,'https://carajas.vtexassets.com/arquivos/ids/26705437/carjas-s3-ecommerce-carajasonline-7897381604469_1.jpg?v=638598204398600000','18916','https://www.carajas.com.br/cabo-flexivel-4mm-50-metros-azul-sil-fios-500224854/p'],
  ['Cabo Flexível 4MM 15 Metros Vermelho SIL Fios',89.9,'https://carajas.vtexassets.com/arquivos/ids/26603279/carjas-s3-ecommerce-carajasonline-7897381638358_1.jpg?v=638719070936700000','24029','https://www.carajas.com.br/cabo-flexivel-4mm-15-metros-vermelho-sil-fios-500224960/p'],
  ['Cabo Flexível 4MM 25 Metros Azul SIL Fios',149.9,'https://carajas.vtexassets.com/arquivos/ids/26603286/carjas-s3-ecommerce-carajasonline-7897381638600_1.jpg?v=638719070937500000','24048','https://www.carajas.com.br/cabo-flexivel-4mm-25-metros-azul-sil-fios-500224897/p'],
  ['Cabo Flexível 6MM 25 Metros Preto SIL Fios',209.9,'https://carajas.vtexassets.com/arquivos/ids/26603297/carjas-s3-ecommerce-carajasonline-7897381639706_1.jpg?v=638719070937970000','18888','https://www.carajas.com.br/cabo-flexivel-6mm-25-metros-preto-sil-fios-500224781/p'],
  ['Cabo Flexível 4MM 15 Metros Azul SIL Fios',89.9,'https://carajas.vtexassets.com/arquivos/ids/26603277/carjas-s3-ecommerce-carajasonline-7897381638341_1.jpg?v=638719070936870000','18898','https://www.carajas.com.br/cabo-flexivel-4mm-15-metros-azul-sil-fios-500224919/p'],
  ['Cabo Flexível 1,5MM 15 Metros Azul SIL Fios',34.9,'https://carajas.vtexassets.com/arquivos/ids/26603305/carjas-s3-ecommerce-carajasonline-7897381643895_1.jpg?v=638719070973770000','23881','https://www.carajas.com.br/cabo-flexivel-1-5mm-15-metros-azul-sil-fios-000010324/p'],
  ['Cabo Flexível 1,5MM 25 Metros Branco SIL Fios',54.9,'https://carajas.vtexassets.com/arquivos/ids/26603311/carjas-s3-ecommerce-carajasonline-7897381644168_1.jpg?v=638719070974700000','18886','https://www.carajas.com.br/cabo-flexivel-1-5mm-25-metros-branco-sil-fios-500225133/p'],
  ['Cabo Flexível 1,5MM 25 Metros Preto SIL Fios',54.9,'https://carajas.vtexassets.com/arquivos/ids/26603310/carjas-s3-ecommerce-carajasonline-7897381644151_1.jpg?v=638719070972200000','24081','https://www.carajas.com.br/cabo-flexivel-1-5mm-25-metros-preto-sil-fios-500224102/p'],
  ['Cabo Sil FlexSil 750 V 50m Vermelho 10mm²',589.9,'https://carajas.vtexassets.com/arquivos/ids/26689578/carjas-s3-ecommerce-carajasonline-7897381604612_1.jpg?v=638719070888070000','46957','https://www.carajas.com.br/cabo-sil-flexsil-750-v-50m-vermelho-10mm²-580337863/p'],
  ['Cabo Flexível 4MM 25 Metros Amarelo SIL Fios',149.9,'https://carajas.vtexassets.com/arquivos/ids/26603289/carjas-s3-ecommerce-carajasonline-7897381638631_1.jpg?v=638719070938270000','24015','https://www.carajas.com.br/cabo-flexivel-4mm-25-metros-amarelo-sil-fios-500224366/p'],
  ['Cabo Flexível 10MM 100 Metros Preto SIL Fios',1119.9,'https://carajas.vtexassets.com/arquivos/ids/26603224/carjas-s3-ecommerce-carajasonline-7897381600775_1.jpg?v=638719070839670000','18881','https://www.carajas.com.br/cabo-flexivel-10mm-100-metros-preto-sil-fios-500224161/p'],
  ['Cabo Flexível 6MM 15 Metros Amarelo SIL Fios',129.9,'https://carajas.vtexassets.com/arquivos/ids/26603295/carjas-s3-ecommerce-carajasonline-7897381639386_1.jpg?v=638719070936700000','18876','https://www.carajas.com.br/cabo-flexivel-6mm-15-metros-amarelo-sil-fios-500224730/p'],
  ['Cabo Flexível 2,5MM 15 Metros Branco SIL Fios',54.9,'https://carajas.vtexassets.com/arquivos/ids/26603263/carjas-s3-ecommerce-carajasonline-7897381636828_1.jpg?v=638719070934400000','18906','https://www.carajas.com.br/cabo-flexivel-2-5mm-15-metros-branco-sil-fios-500224994/p'],
  ['Cabo Flexível 6MM 15 Metros Vermelho SIL Fios',129.9,'https://carajas.vtexassets.com/arquivos/ids/26603294/carjas-s3-ecommerce-carajasonline-7897381639362_1.jpg?v=638719070938830000','24031','https://www.carajas.com.br/cabo-flexivel-6mm-15-metros-vermelho-sil-fios-500224528/p'],
  ['Cabo SIL FlexSil 750 V 50m Branco 10mm²',589.9,'https://carajas.vtexassets.com/arquivos/ids/26689575/carjas-s3-ecommerce-carajasonline-7897381604582_1.jpg?v=638719070882630000','46962','https://www.carajas.com.br/cabo-sil-flexsil-750-v-50m-branco-10mm²-580337839/p'],
  ['Cabo Flexível SIL 2,5mm² 25m Vermelho',103.44,'https://carajas.vtexassets.com/arquivos/ids/26603207/carjas-s3-ecommerce-carajasonline-7897381604438_1.jpg?v=638719070882300000','2525VM','https://www.inovasp.com.br/fios-e-cabos/cabo-flexivel-sil-25mm-com-25m-vermelho-2525vm/p'],
  ['Cabo Flexível SIL 2,5mm² 25m Preto',103.44,'https://carajas.vtexassets.com/arquivos/ids/26603240/carjas-s3-ecommerce-carajasonline-7897381604438_1.jpg?v=638719070882300000','2525PT','https://www.inovasp.com.br/fios-e-cabos/cabo-flexivel-sil-25mm-com-25m-preto/p'],
  ['Cabo Flexível SIL 2,5mm² 25m Verde',103.44,'https://carajas.vtexassets.com/arquivos/ids/26603244/carjas-s3-ecommerce-carajasonline-7897381604438_1.jpg?v=638719070882300000','2525VD','https://www.inovasp.com.br/fios-e-cabos/cabo-flexivel-sil-25mm-com-25m-verde/p'],
  ['Cabo Flexível SIL 2,5mm² 25m Cinza',103.44,'https://carajas.vtexassets.com/arquivos/ids/26603297/carjas-s3-ecommerce-carajasonline-7897381604438_1.jpg?v=638719070882300000','2525CZ','https://www.inovasp.com.br/fios-e-cabos/cabo-flexivel-sil-25mm-com-25m-cinza/p'],
  ['Cabo Flexível SIL 2,5mm² 25m Branco',103.44,'https://carajas.vtexassets.com/arquivos/ids/26603204/carjas-s3-ecommerce-carajasonline-7897381604438_1.jpg?v=638719070882300000','2525BR','https://www.inovasp.com.br/fios-e-cabos/cabo-flexivel-sil-25mm-com-25m-branco/p'],
  ['Cabo Flexível SIL 2,5mm² 25m Azul',103.44,'https://carajas.vtexassets.com/arquivos/ids/26603241/carjas-s3-ecommerce-carajasonline-7897381604438_1.jpg?v=638719070882300000','2525AZ','https://www.inovasp.com.br/cabo-flexivel-sil-25mm-com-25m-azul/p'],
  ['Cabo Flexível SIL 2,5mm² 25m Amarelo',103.44,'https://carajas.vtexassets.com/arquivos/ids/26603289/carjas-s3-ecommerce-carajasonline-7897381604438_1.jpg?v=638719070882300000','2525AM','https://www.inovasp.com.br/cabo-flexivel-sil-25mm-com-25m-amarelo/p']
];

if (Array.isArray(window.copaferCatalogRows)) catalogRows.unshift(...window.copaferCatalogRows);

const localImageAliases = {'26603263':'26603311','26603294':'26603279','26603295':'26603289','26689575':'26603311'};
const localImageIds = new Set(['26603203','26603204','26603207','26603224','26603240','26603241','26603244','26603263','26603277','26603279','26603286','26603289','26603294','26603295','26603297','26603305','26603310','26603311','26705437','26689575','26689578']);

window.productCatalog = catalogRows.map(([title,price,image,sku,url],index)=>{
  const originalPrice=price;
  const discountedPrice=Math.round((originalPrice*0.9+Number.EPSILON)*100)/100;
  const gaugeValue=(title.match(/(\d+(?:[,.]\d+)?)\s*mm/i)||[])[1]||'1,5';
  const gauge=String(Number(gaugeValue.replace(',','.'))).replace('.',',');
  const length=Number((title.match(/(\d+)\s*(?:metros|m\b)/i)||[])[1])||100;
  const normalizedTitle=title.normalize('NFD').replace(/[\u0300-\u036f]/g,'');
  const colorMatch=normalizedTitle.match(/\b(azul\s+escuro|verde\s*(?:e|\/)\s*amarelo|amarelo|azul|branco|cinza|laranja|marrom|preto|verde|vermelho)\b/i);
  const colorKey=colorMatch?.[1].replace(/\s+/g,' ').toLowerCase();
  const colorLabels={'azul escuro':'Azul Escuro','verde e amarelo':'Verde e Amarelo','verde/amarelo':'Verde e Amarelo'};
  const color=colorLabels[colorKey]||colorKey?.replace(/\b\w/g,char=>char.toUpperCase())||'Azul';
  const imageId=(image.match(/\/ids\/(\d+)/)||[])[1];
  const localImage=localImageIds.has(imageId)?`./product-images/${localImageAliases[imageId]||imageId}.jpg`:image;
  const voltage=(title.match(/(\d+)\s*(?:V\b|Volts?)/i)||[])[1]||'750';
  return {id:index+1,title,price:discountedPrice,originalPrice,image:localImage,brand:'SIL',voltage:`${voltage}V`,gauge,length,color,code:sku,url,description:gauge==='10'?flexsilDescription:standardDescription};
});



