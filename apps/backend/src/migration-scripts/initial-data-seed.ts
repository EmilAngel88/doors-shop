import { MedusaContainer } from "@medusajs/framework";
import {
  ContainerRegistrationKeys,
  ModuleRegistrationName,
  Modules,
  ProductStatus,
} from "@medusajs/framework/utils";
import {
  createApiKeysWorkflow,
  createCollectionsWorkflow,
  createInventoryLevelsWorkflow,
  createProductCategoriesWorkflow,
  createProductsWorkflow,
  createRegionsWorkflow,
  createSalesChannelsWorkflow,
  createShippingOptionsWorkflow,
  createShippingProfilesWorkflow,
  createStockLocationsWorkflow,
  createStoresWorkflow,
  createTaxRegionsWorkflow,
  linkSalesChannelsToApiKeyWorkflow,
  linkSalesChannelsToStockLocationWorkflow,
} from "@medusajs/medusa/core-flows";

const PRODUCT_THUMBNAILS = {
  "ferroni-city-comfort": "/product-fallbacks/ferroni-city-comfort-1.png",
  "ferroni-thermo-house": "/product-fallbacks/ferroni-thermo-house-1.png",
  "ferroni-mirror-hall": "/product-fallbacks/ferroni-mirror-hall-1.png",
  "ferroni-guard-slate": "/product-fallbacks/ferroni-guard-slate-1.png",
  "ferroni-cottage-oak": "/product-fallbacks/ferroni-cottage-oak-1.png",
  "ferroni-urban-graphite": "/product-fallbacks/ferroni-urban-graphite-1.png",
  "moi-dveri-linea": "/product-fallbacks/moi-dveri-linea-1.png",
  "moi-dveri-classic-glass": "/product-fallbacks/moi-dveri-classic-glass-1.png",
  "moi-dveri-loft-panel": "/product-fallbacks/moi-dveri-loft-panel-1.png",
  "moi-dveri-neo-ash": "/product-fallbacks/moi-dveri-neo-ash-1.png",
  "moi-dveri-veranda-light": "/product-fallbacks/moi-dveri-veranda-light-1.png",
  "moi-dveri-studio-black-glass": "/product-fallbacks/moi-dveri-studio-black-glass-1.png",
} as const;

export default async function initial_data_seed({
  container,
}: {
  container: MedusaContainer;
}) {
  const logger = container.resolve(ContainerRegistrationKeys.LOGGER);
  const link = container.resolve(ContainerRegistrationKeys.LINK);
  const query = container.resolve(ContainerRegistrationKeys.QUERY);
  const fulfillmentModuleService = container.resolve(
    ModuleRegistrationName.FULFILLMENT
  );

  const countries = ["gb", "de", "dk", "se", "fr", "es", "it"];

  logger.info("Seeding store data...");
  const {
    result: [defaultSalesChannel],
  } = await createSalesChannelsWorkflow(container).run({
    input: {
      salesChannelsData: [
        {
          name: "Основной канал продаж",
          description: "Онлайн-витрина и заявки дверного магазина",
        },
      ],
    },
  });

  const {
    result: [publishableApiKey],
  } = await createApiKeysWorkflow(container).run({
    input: {
      api_keys: [
        {
          title: "Storefront Publishable API Key",
          type: "publishable",
          created_by: "",
        },
      ],
    },
  });

  await linkSalesChannelsToApiKeyWorkflow(container).run({
    input: {
      id: publishableApiKey.id,
      add: [defaultSalesChannel.id],
    },
  });

  const {
    result: [store],
  } = await createStoresWorkflow(container).run({
    input: {
      stores: [
        {
          name: "Империя Дверей",
          supported_currencies: [
            {
              currency_code: "eur",
              is_default: true,
            },
            {
              currency_code: "usd",
              is_default: false,
            },
          ],
          default_sales_channel_id: defaultSalesChannel.id,
        },
      ],
    },
  });

  logger.info("Seeding region data...");
  const { result: regionResult } = await createRegionsWorkflow(container).run({
    input: {
      regions: [
        {
          name: "Europe",
          currency_code: "eur",
          countries,
          payment_providers: ["pp_system_default"],
        },
      ],
    },
  });
  const region = regionResult[0];
  logger.info("Finished seeding regions.");

  logger.info("Seeding tax regions...");
  await createTaxRegionsWorkflow(container).run({
    input: countries.map((country_code) => ({
      country_code,
      provider_id: "tp_system",
    })),
  });
  logger.info("Finished seeding tax regions.");

  logger.info("Seeding stock location data...");
  const { result: stockLocationResult } = await createStockLocationsWorkflow(
    container
  ).run({
    input: {
      locations: [
        {
          name: "Склад дверных комплектов",
          address: {
            city: "Krasnodar",
            country_code: "DK",
            address_1: "",
          },
        },
      ],
    },
  });
  const stockLocation = stockLocationResult[0];

  await link.create({
    [Modules.STOCK_LOCATION]: {
      stock_location_id: stockLocation.id,
    },
    [Modules.FULFILLMENT]: {
      fulfillment_provider_id: "manual_manual",
    },
  });

  logger.info("Seeding fulfillment data...");
  // This is created by a migration script in core.
  const { data: shippingProfileResult } = await query.graph({
    entity: "shipping_profile",
    fields: ["id"],
  });
  const shippingProfile = shippingProfileResult[0];

  const fulfillmentSet = await fulfillmentModuleService.createFulfillmentSets({
    name: "Door showroom delivery",
    type: "shipping",
    service_zones: [
      {
        name: "Europe",
        geo_zones: [
          {
            country_code: "gb",
            type: "country",
          },
          {
            country_code: "de",
            type: "country",
          },
          {
            country_code: "dk",
            type: "country",
          },
          {
            country_code: "se",
            type: "country",
          },
          {
            country_code: "fr",
            type: "country",
          },
          {
            country_code: "es",
            type: "country",
          },
          {
            country_code: "it",
            type: "country",
          },
        ],
      },
    ],
  });

  await link.create({
    [Modules.STOCK_LOCATION]: {
      stock_location_id: stockLocation.id,
    },
    [Modules.FULFILLMENT]: {
      fulfillment_set_id: fulfillmentSet.id,
    },
  });

  await createShippingOptionsWorkflow(container).run({
    input: [
      {
        name: "Доставка по согласованию",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "Согласовать доставку",
          description: "Менеджер подтверждает дату доставки после уточнения заказа.",
          code: "door-delivery",
        },
        prices: [
          {
            currency_code: "usd",
            amount: 10,
          },
          {
            currency_code: "eur",
            amount: 10,
          },
          {
            region_id: region.id,
            amount: 10,
          },
        ],
        rules: [
          {
            attribute: "enabled_in_store",
            value: "true",
            operator: "eq",
          },
          {
            attribute: "is_return",
            value: "false",
            operator: "eq",
          },
        ],
      },
      {
        name: "Доставка и монтаж",
        price_type: "flat",
        provider_id: "manual_manual",
        service_zone_id: fulfillmentSet.service_zones[0].id,
        shipping_profile_id: shippingProfile.id,
        type: {
          label: "С доставкой и монтажом",
          description: "Заявка уходит на подтверждение менеджеру и монтажной группе.",
          code: "door-installation",
        },
        prices: [
          {
            currency_code: "usd",
            amount: 10,
          },
          {
            currency_code: "eur",
            amount: 10,
          },
          {
            region_id: region.id,
            amount: 10,
          },
        ],
        rules: [
          {
            attribute: "enabled_in_store",
            value: "true",
            operator: "eq",
          },
          {
            attribute: "is_return",
            value: "false",
            operator: "eq",
          },
        ],
      },
    ],
  });
  logger.info("Finished seeding fulfillment data.");

  await linkSalesChannelsToStockLocationWorkflow(container).run({
    input: {
      id: stockLocation.id,
      add: [defaultSalesChannel.id],
    },
  });
  logger.info("Finished seeding stock location data.");

  logger.info("Seeding product data...");

  const { result: categoryResult } = await createProductCategoriesWorkflow(
    container
  ).run({
    input: {
      product_categories: [
        {
          name: "Входные двери",
          is_active: true,
        },
        {
          name: "Межкомнатные двери",
          is_active: true,
        },
        {
          name: "Фурнитура и комплектующие",
          is_active: true,
        },
      ],
    },
  });

  const { result: collectionResult } = await createCollectionsWorkflow(
    container
  ).run({
    input: {
      collections: [
        {
          title: "Ferroni",
          handle: "ferroni",
        },
        {
          title: "Мои Двери",
          handle: "moi-dveri",
        },
        {
          title: "Входные двери",
          handle: "entry-doors",
        },
        {
          title: "Межкомнатные двери",
          handle: "interior-doors",
        },
      ],
    },
  });

  await createProductsWorkflow(container).run({
    input: {
      products: [
        {
          title: "Ferroni City Comfort",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Входные двери")!.id,
          ],
          description:
            "Квартирная входная дверь с декоративной внутренней панелью, базовой шумоизоляцией и сборкой под типовой городской проём.",
          handle: "ferroni-city-comfort",
          thumbnail: PRODUCT_THUMBNAILS["ferroni-city-comfort"],
          weight: 90000,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id:
            collectionResult.find((collection) => collection.title === "Ferroni")
              ?.id,
          options: [
            {
              title: "Комплектация",
              values: ["Базовая"],
            },
          ],
          metadata: {
            manufacturer: "Ferroni",
            collection: "Квартирные двери",
            color: "Тёмный наружный лист / светлая панель",
            style: "Современный",
            insulation: "Базовая шумоизоляция",
            seals: "2 контура уплотнения",
            lock: "Комплект цилиндровых замков",
            installation: "Замер и монтаж по согласованию",
            warranty: "12 месяцев",
            custom_size: false,
            hit: true,
          },
          variants: [
            {
              title: "Базовая комплектация",
              sku: "FERRONI-CITY-COMFORT-BASE",
              options: {
                Комплектация: "Базовая",
              },
              prices: [
                {
                  amount: 52000,
                  currency_code: "eur",
                },
                {
                  amount: 52000,
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
        {
          title: "Ferroni Thermo House",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Входные двери")!.id,
          ],
          description:
            "Уличная входная дверь для частного дома с усиленным утеплением, наружным режимом эксплуатации и подбором через замер.",
          handle: "ferroni-thermo-house",
          thumbnail: PRODUCT_THUMBNAILS["ferroni-thermo-house"],
          weight: 98000,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id:
            collectionResult.find((collection) => collection.title === "Ferroni")
              ?.id,
          options: [
            {
              title: "Комплектация",
              values: ["Базовая"],
            },
          ],
          metadata: {
            manufacturer: "Ferroni",
            collection: "Для частного дома",
            color: "Тёмное наружное покрытие",
            style: "Практичный современный",
            insulation: "Утеплённый короб и полотно",
            seals: "3 контура уплотнения",
            thermal_break: "Да",
            lock: "Основной и дополнительный замок",
            installation: "Монтаж после проверки наружного проёма",
            warranty: "12 месяцев",
            custom_size: true,
            made_to_measure: true,
          },
          variants: [
            {
              title: "Базовая комплектация",
              sku: "FERRONI-THERMO-HOUSE-BASE",
              options: {
                Комплектация: "Базовая",
              },
              prices: [
                {
                  amount: 74000,
                  currency_code: "eur",
                },
                {
                  amount: 74000,
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
        {
          title: "Ferroni Mirror Hall",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Входные двери")!.id,
          ],
          description:
            "Входная дверь для квартиры с зеркалом на внутренней панели и визуальным акцентом для компактной прихожей.",
          handle: "ferroni-mirror-hall",
          thumbnail: PRODUCT_THUMBNAILS["ferroni-mirror-hall"],
          weight: 93000,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id:
            collectionResult.find((collection) => collection.title === "Ferroni")
              ?.id,
          options: [
            {
              title: "Комплектация",
              values: ["Базовая"],
            },
          ],
          metadata: {
            manufacturer: "Ferroni",
            collection: "Зеркальные модели",
            color: "Тёмный внешний лист / панель с зеркалом",
            style: "Современный",
            insulation: "Для квартиры",
            seals: "2 контура уплотнения",
            mirror: "Да",
            lock: "Комплект замков",
            installation: "Монтаж в квартирный проём",
            warranty: "12 месяцев",
            is_new: true,
          },
          variants: [
            {
              title: "Базовая комплектация",
              sku: "FERRONI-MIRROR-HALL-BASE",
              options: {
                Комплектация: "Базовая",
              },
              prices: [
                {
                  amount: 61000,
                  currency_code: "eur",
                },
                {
                  amount: 61000,
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
        {
          title: "Ferroni Guard Slate",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Входные двери")!.id,
          ],
          description:
            "Усиленная входная дверь для квартиры или офиса с акцентом на замковую группу, стабильную геометрию и строгую внешнюю отделку.",
          handle: "ferroni-guard-slate",
          thumbnail: PRODUCT_THUMBNAILS["ferroni-guard-slate"],
          weight: 96000,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id:
            collectionResult.find((collection) => collection.title === "Ferroni")
              ?.id,
          options: [
            {
              title: "Комплектация",
              values: ["Базовая"],
            },
          ],
          metadata: {
            manufacturer: "Ferroni",
            collection: "Защитные решения",
            color: "Тёмный сланцевый декор",
            style: "Строгий современный",
            insulation: "Для квартиры и офиса",
            seals: "3 контура уплотнения",
            lock: "Усиленная замковая группа",
            installation: "Монтаж по согласованию с проёмом",
            warranty: "12 месяцев",
            hit: true,
          },
          variants: [
            {
              title: "Базовая комплектация",
              sku: "FERRONI-GUARD-SLATE-BASE",
              options: {
                Комплектация: "Базовая",
              },
              prices: [
                {
                  amount: 68000,
                  currency_code: "eur",
                },
                {
                  amount: 68000,
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
        {
          title: "Ferroni Cottage Oak",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Входные двери")!.id,
          ],
          description:
            "Тёплая входная дверь для частного дома с древесным декором, наружным исполнением и расчётом под фасадный вход.",
          handle: "ferroni-cottage-oak",
          thumbnail: PRODUCT_THUMBNAILS["ferroni-cottage-oak"],
          weight: 101000,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id:
            collectionResult.find((collection) => collection.title === "Ferroni")
              ?.id,
          options: [
            {
              title: "Комплектация",
              values: ["Базовая"],
            },
          ],
          metadata: {
            manufacturer: "Ferroni",
            collection: "Для частного дома",
            color: "Дубовый наружный декор",
            style: "Тёплый дом",
            insulation: "Усиленное утепление",
            seals: "3 контура уплотнения",
            thermal_break: "Да",
            lock: "Основной и дополнительный замок",
            installation: "Замер и монтаж под фасадный проём",
            warranty: "12 месяцев",
            made_to_measure: true,
          },
          variants: [
            {
              title: "Базовая комплектация",
              sku: "FERRONI-COTTAGE-OAK-BASE",
              options: {
                Комплектация: "Базовая",
              },
              prices: [
                {
                  amount: 79000,
                  currency_code: "eur",
                },
                {
                  amount: 79000,
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
        {
          title: "Ferroni Urban Graphite",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Входные двери")!.id,
          ],
          description:
            "Современная квартирная дверь в графитовом оформлении для интерьеров с тёмными акцентами и лаконичной прихожей.",
          handle: "ferroni-urban-graphite",
          thumbnail: PRODUCT_THUMBNAILS["ferroni-urban-graphite"],
          weight: 91000,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id:
            collectionResult.find((collection) => collection.title === "Ferroni")
              ?.id,
          options: [
            {
              title: "Комплектация",
              values: ["Базовая"],
            },
          ],
          metadata: {
            manufacturer: "Ferroni",
            collection: "Городские акцентные",
            color: "Графитовый декор",
            style: "Современный",
            insulation: "Для квартиры",
            seals: "2 контура уплотнения",
            lock: "Комплект замков и ручка",
            installation: "Монтаж в городской квартире",
            warranty: "12 месяцев",
            promo: true,
          },
          variants: [
            {
              title: "Базовая комплектация",
              sku: "FERRONI-URBAN-GRAPHITE-BASE",
              options: {
                Комплектация: "Базовая",
              },
              prices: [
                {
                  amount: 58000,
                  currency_code: "eur",
                },
                {
                  amount: 58000,
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
        {
          title: "Мои Двери Linea",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Межкомнатные двери")!.id,
          ],
          description:
            "Современная межкомнатная дверь с лаконичной геометрией и продажей комплектом под один проём.",
          handle: "moi-dveri-linea",
          thumbnail: PRODUCT_THUMBNAILS["moi-dveri-linea"],
          weight: 35000,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id:
            collectionResult.find((collection) => collection.title === "Мои Двери")
              ?.id,
          options: [
            {
              title: "Размер",
              values: ["700x2000", "800x2000"],
            },
          ],
          metadata: {
            manufacturer: "Мои Двери",
            collection: "Современные коллекции",
            coating: "Матовая эмаль",
            color: "Светлый древесный декор",
            style: "Современный",
            glass: "Нет",
            custom_size: true,
            installation: "Монтаж межкомнатной двери под ключ",
            warranty: "12 месяцев",
          },
          variants: [
            {
              title: "Полотно 700x2000",
              sku: "MOI-DVERI-LINEA-700",
              options: {
                Размер: "700x2000",
              },
              prices: [
                {
                  amount: 19500,
                  currency_code: "eur",
                },
                {
                  amount: 19500,
                  currency_code: "usd",
                },
              ],
            },
            {
              title: "Полотно 800x2000",
              sku: "MOI-DVERI-LINEA-800",
              options: {
                Размер: "800x2000",
              },
              prices: [
                {
                  amount: 20500,
                  currency_code: "eur",
                },
                {
                  amount: 20500,
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
        {
          title: "Мои Двери Classic Glass",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Межкомнатные двери")!.id,
          ],
          description:
            "Классическая межкомнатная дверь со стеклом для жилых зон, где важны свет, аккуратная подача и комплектация на несколько комнат.",
          handle: "moi-dveri-classic-glass",
          thumbnail: PRODUCT_THUMBNAILS["moi-dveri-classic-glass"],
          weight: 36000,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id:
            collectionResult.find((collection) => collection.title === "Мои Двери")
              ?.id,
          options: [
            {
              title: "Размер",
              values: ["700x2000", "800x2000"],
            },
          ],
          metadata: {
            manufacturer: "Мои Двери",
            collection: "Классические решения",
            coating: "Светлый декор",
            color: "Слоновая кость",
            style: "Классический",
            glass: "Да",
            installation: "Монтаж межкомнатной двери под ключ",
            warranty: "12 месяцев",
            sale: true,
          },
          variants: [
            {
              title: "Полотно 700x2000",
              sku: "MOI-DVERI-CLASSIC-GLASS-700",
              options: {
                Размер: "700x2000",
              },
              prices: [
                {
                  amount: 24000,
                  currency_code: "eur",
                },
                {
                  amount: 24000,
                  currency_code: "usd",
                },
              ],
            },
            {
              title: "Полотно 800x2000",
              sku: "MOI-DVERI-CLASSIC-GLASS-800",
              options: {
                Размер: "800x2000",
              },
              prices: [
                {
                  amount: 25000,
                  currency_code: "eur",
                },
                {
                  amount: 25000,
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
        {
          title: "Мои Двери Loft Panel",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Межкомнатные двери")!.id,
          ],
          description:
            "Акцентная межкомнатная дверь для современных и loft-интерьеров с подбором ручек, погонажа и комплектующих под проект.",
          handle: "moi-dveri-loft-panel",
          thumbnail: PRODUCT_THUMBNAILS["moi-dveri-loft-panel"],
          weight: 37000,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id:
            collectionResult.find((collection) => collection.title === "Мои Двери")
              ?.id,
          options: [
            {
              title: "Размер",
              values: ["700x2000", "800x2000"],
            },
          ],
          metadata: {
            manufacturer: "Мои Двери",
            collection: "Акцентные модели",
            coating: "Рельефный декор",
            color: "Графит",
            style: "Loft",
            glass: "Нет",
            installation: "Монтаж межкомнатной двери под ключ",
            warranty: "12 месяцев",
            promo: true,
          },
          variants: [
            {
              title: "Полотно 700x2000",
              sku: "MOI-DVERI-LOFT-PANEL-700",
              options: {
                Размер: "700x2000",
              },
              prices: [
                {
                  amount: 27500,
                  currency_code: "eur",
                },
                {
                  amount: 27500,
                  currency_code: "usd",
                },
              ],
            },
            {
              title: "Полотно 800x2000",
              sku: "MOI-DVERI-LOFT-PANEL-800",
              options: {
                Размер: "800x2000",
              },
              prices: [
                {
                  amount: 28500,
                  currency_code: "eur",
                },
                {
                  amount: 28500,
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
        {
          title: "Мои Двери Neo Ash",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Межкомнатные двери")!.id,
          ],
          description:
            "Современная межкомнатная дверь в светлом декоре ясень для спокойных интерьеров, где нужна единая серия на несколько комнат.",
          handle: "moi-dveri-neo-ash",
          thumbnail: PRODUCT_THUMBNAILS["moi-dveri-neo-ash"],
          weight: 34500,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id:
            collectionResult.find((collection) => collection.title === "Мои Двери")
              ?.id,
          options: [
            {
              title: "Размер",
              values: ["700x2000", "800x2000"],
            },
          ],
          metadata: {
            manufacturer: "Мои Двери",
            collection: "Современные коллекции",
            coating: "Декор светлый ясень",
            color: "Светлый ясень",
            style: "Современный",
            glass: "Нет",
            installation: "Монтаж межкомнатной двери под ключ",
            warranty: "12 месяцев",
          },
          variants: [
            {
              title: "Полотно 700x2000",
              sku: "MOI-DVERI-NEO-ASH-700",
              options: {
                Размер: "700x2000",
              },
              prices: [
                {
                  amount: 21500,
                  currency_code: "eur",
                },
                {
                  amount: 21500,
                  currency_code: "usd",
                },
              ],
            },
            {
              title: "Полотно 800x2000",
              sku: "MOI-DVERI-NEO-ASH-800",
              options: {
                Размер: "800x2000",
              },
              prices: [
                {
                  amount: 22500,
                  currency_code: "eur",
                },
                {
                  amount: 22500,
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
        {
          title: "Мои Двери Veranda Light",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Межкомнатные двери")!.id,
          ],
          description:
            "Светлая межкомнатная дверь для жилых и проходных зон, где важно добавить света, мягкой отделки и аккуратной интерьерной подачи.",
          handle: "moi-dveri-veranda-light",
          thumbnail: PRODUCT_THUMBNAILS["moi-dveri-veranda-light"],
          weight: 35200,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id:
            collectionResult.find((collection) => collection.title === "Мои Двери")
              ?.id,
          options: [
            {
              title: "Размер",
              values: ["700x2000", "800x2000"],
            },
          ],
          metadata: {
            manufacturer: "Мои Двери",
            collection: "Светлые решения",
            coating: "Светлая эмаль",
            color: "Молочный светлый",
            style: "Мягкая классика",
            glass: "Нет",
            installation: "Монтаж межкомнатной двери под ключ",
            warranty: "12 месяцев",
            sale: true,
          },
          variants: [
            {
              title: "Полотно 700x2000",
              sku: "MOI-DVERI-VERANDA-LIGHT-700",
              options: {
                Размер: "700x2000",
              },
              prices: [
                {
                  amount: 23000,
                  currency_code: "eur",
                },
                {
                  amount: 23000,
                  currency_code: "usd",
                },
              ],
            },
            {
              title: "Полотно 800x2000",
              sku: "MOI-DVERI-VERANDA-LIGHT-800",
              options: {
                Размер: "800x2000",
              },
              prices: [
                {
                  amount: 24000,
                  currency_code: "eur",
                },
                {
                  amount: 24000,
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
        {
          title: "Мои Двери Studio Black Glass",
          category_ids: [
            categoryResult.find((cat) => cat.name === "Межкомнатные двери")!.id,
          ],
          description:
            "Акцентная межкомнатная дверь с тёмным профилем и стеклом для студий, кабинетов и современных квартирных интерьеров.",
          handle: "moi-dveri-studio-black-glass",
          thumbnail: PRODUCT_THUMBNAILS["moi-dveri-studio-black-glass"],
          weight: 37800,
          status: ProductStatus.PUBLISHED,
          shipping_profile_id: shippingProfile.id,
          collection_id:
            collectionResult.find((collection) => collection.title === "Мои Двери")
              ?.id,
          options: [
            {
              title: "Размер",
              values: ["700x2000", "800x2000"],
            },
          ],
          metadata: {
            manufacturer: "Мои Двери",
            collection: "Акцентные модели",
            coating: "Тёмный профиль",
            color: "Чёрный графит",
            style: "Studio / Loft",
            glass: "Да",
            installation: "Монтаж межкомнатной двери под ключ",
            warranty: "12 месяцев",
            promo: true,
          },
          variants: [
            {
              title: "Полотно 700x2000",
              sku: "MOI-DVERI-STUDIO-BLACK-GLASS-700",
              options: {
                Размер: "700x2000",
              },
              prices: [
                {
                  amount: 29500,
                  currency_code: "eur",
                },
                {
                  amount: 29500,
                  currency_code: "usd",
                },
              ],
            },
            {
              title: "Полотно 800x2000",
              sku: "MOI-DVERI-STUDIO-BLACK-GLASS-800",
              options: {
                Размер: "800x2000",
              },
              prices: [
                {
                  amount: 30500,
                  currency_code: "eur",
                },
                {
                  amount: 30500,
                  currency_code: "usd",
                },
              ],
            },
          ],
          sales_channels: [
            {
              id: defaultSalesChannel.id,
            },
          ],
        },
      ],
    },
  });
  logger.info("Finished seeding product data.");

  logger.info("Seeding inventory levels.");

  const { data: inventoryItems } = await query.graph({
    entity: "inventory_item",
    fields: ["id"],
  });

  await createInventoryLevelsWorkflow(container).run({
    input: {
      inventory_levels: inventoryItems.map((item) => ({
        location_id: stockLocation.id,
        stocked_quantity: 1000000,
        inventory_item_id: item.id,
      })),
    },
  });

  logger.info("Finished seeding inventory levels data.");
}
