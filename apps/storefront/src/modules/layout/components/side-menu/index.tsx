"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import { ArrowRightMini, XMark } from "@medusajs/icons"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import { Text } from "@modules/common/components/ui"
import { Fragment } from "react"
import { MAIN_NAV_LINKS, COMPANY_INFO } from "@lib/door-shop"
import { HttpTypes } from "@medusajs/types"

type SideMenuProps = {
  categories: HttpTypes.StoreProductCategory[]
}

const SideMenu = ({ categories }: SideMenuProps) => {
  const categoryLinks = categories.map((category) => ({
    href: `/categories/${category.handle}`,
    label: category.name,
  }))

  return (
    <div className="h-full">
      <div className="flex items-center h-full">
        <Popover className="h-full flex">
          {({ open, close }) => (
            <>
              <div className="relative flex h-full">
                <Popover.Button
                  data-testid="nav-menu-button"
                  className="relative flex h-full items-center rounded-full border border-stone-300 px-4 text-sm transition-all ease-out duration-200 hover:border-stone-950 hover:text-stone-950 focus:outline-none"
                >
                  Меню
                </Popover.Button>
              </div>

              {open && (
                <div
                  className="fixed inset-0 z-[50] bg-black/0 pointer-events-auto"
                  onClick={close}
                  data-testid="side-menu-backdrop"
                />
              )}

              <Transition
                show={open}
                as={Fragment}
                enter="transition ease-out duration-150"
                enterFrom="opacity-0"
                enterTo="opacity-100 backdrop-blur-2xl"
                leave="transition ease-in duration-150"
                leaveFrom="opacity-100 backdrop-blur-2xl"
                leaveTo="opacity-0"
              >
                <PopoverPanel className="absolute inset-x-0 z-[51] m-2 flex h-[calc(100vh-1rem)] w-full flex-col pr-4 text-sm text-stone-100 backdrop-blur-2xl sm:min-w-min sm:w-1/3 sm:pr-0 2xl:w-1/4">
                  <div
                    data-testid="nav-menu-popup"
                    className="flex h-full flex-col justify-between rounded-[28px] bg-[rgba(28,25,23,0.92)] p-6"
                  >
                    <div className="flex justify-end" id="xmark">
                      <button data-testid="close-menu-button" onClick={close}>
                        <XMark />
                      </button>
                    </div>
                    <div className="grid gap-10">
                      <div>
                        <p className="mb-5 text-xs uppercase tracking-[0.3em] text-stone-400">
                          Разделы
                        </p>
                        <ul className="flex flex-col items-start justify-start gap-5">
                          {MAIN_NAV_LINKS.map((link) => {
                            return (
                              <li key={link.href}>
                                <LocalizedClientLink
                                  href={link.href}
                                  className="text-3xl leading-10 hover:text-stone-300"
                                  onClick={close}
                                >
                                  {link.label}
                                </LocalizedClientLink>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                      <div>
                        <p className="mb-5 text-xs uppercase tracking-[0.3em] text-stone-400">
                          Каталог
                        </p>
                        <ul className="grid gap-3">
                          <li>
                            <LocalizedClientLink
                              href="/request"
                              className="text-base text-stone-200 hover:text-white"
                              onClick={close}
                            >
                              Заявка на подбор
                            </LocalizedClientLink>
                          </li>
                          {categoryLinks.map((link) => {
                            return (
                              <li key={link.href}>
                                <LocalizedClientLink
                                  href={link.href}
                                  className="text-base text-stone-200 hover:text-white"
                                  onClick={close}
                                >
                                  {link.label}
                                </LocalizedClientLink>
                              </li>
                            )
                          })}
                        </ul>
                      </div>
                    </div>
                    <div className="flex flex-col gap-y-6">
                      <div className="flex items-center justify-between text-stone-300">
                        <a href={COMPANY_INFO.phoneHref}>{COMPANY_INFO.phone}</a>
                        <ArrowRightMini />
                      </div>
                      <Text className="txt-compact-small text-stone-400">
                        {COMPANY_INFO.address}
                      </Text>
                      <Text className="txt-compact-small text-stone-400">
                        {COMPANY_INFO.scheduleWeekdays}
                        <br />
                        {COMPANY_INFO.scheduleWeekend}
                      </Text>
                    </div>
                  </div>
                </PopoverPanel>
              </Transition>
            </>
          )}
        </Popover>
      </div>
    </div>
  )
}

export default SideMenu
