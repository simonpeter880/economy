"use client"

import { Popover, PopoverPanel, Transition } from "@headlessui/react"
import { ArrowRightMini, XMark } from "@medusajs/icons"
import { Text, clx, useToggleState } from "@medusajs/ui"
import { Fragment } from "react"

import { Locale } from "@lib/data/locales"
import { HttpTypes } from "@medusajs/types"
import LocalizedClientLink from "@modules/common/components/localized-client-link"
import CountrySelect from "../country-select"
import LanguageSelect from "../language-select"

const menuItems = [
  {
    name: "Flash Deals 🔥",
    href: "/store",
    className: "text-em-red",
    testId: "flash-deals-link",
  },
  {
    name: "Smartphones",
    href: "/categories/smartphones",
    testId: "smartphones-link",
  },
  { name: "Laptops", href: "/categories/laptops", testId: "laptops-link" },
  {
    name: "Audio & Earbuds",
    href: "/categories/audio-earbuds",
    testId: "audio-earbuds-link",
  },
  {
    name: "Accessories",
    href: "/categories/accessories",
    testId: "accessories-link",
  },
  {
    name: "Wearables",
    href: "/categories/wearables",
    testId: "wearables-link",
  },
  { name: "Storage", href: "/categories/storage", testId: "storage-link" },
  { name: "My Account", href: "/account", testId: "my-account-link" },
  { name: "Cart", href: "/cart", testId: "cart-link" },
]

type SideMenuProps = {
  regions: HttpTypes.StoreRegion[] | null
  locales: Locale[] | null
  currentLocale: string | null
}

const SideMenu = ({ regions, locales, currentLocale }: SideMenuProps) => {
  const countryToggleState = useToggleState()
  const languageToggleState = useToggleState()

  return (
    <div className="h-full">
      <div className="flex items-center h-full">
        <Popover className="h-full flex">
          {({ open, close }) => (
            <>
              <div className="relative flex h-full">
                <Popover.Button
                  data-testid="nav-menu-button"
                  className="relative h-11 min-w-11 px-3 flex items-center justify-center transition-colors duration-200 focus:outline-none text-white hover:text-em-yellow"
                  aria-label="Open menu"
                >
                  <span className="text-2xl leading-none" aria-hidden="true">
                    ☰
                  </span>
                </Popover.Button>
              </div>

              {open && (
                <div
                  className="fixed inset-0 z-[50] bg-black/20 pointer-events-auto"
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
                <PopoverPanel className="flex flex-col absolute w-full pr-4 sm:pr-0 sm:w-[26rem] sm:min-w-min h-[calc(100vh-1rem)] z-[51] inset-x-0 text-sm text-white m-2 backdrop-blur-2xl">
                  <div
                    data-testid="nav-menu-popup"
                    className="flex flex-col h-full bg-em-blue-dark rounded-large justify-between p-6 shadow-em-card"
                  >
                    <div className="flex justify-end" id="xmark">
                      <button
                        data-testid="close-menu-button"
                        onClick={close}
                        className="h-11 w-11 inline-flex items-center justify-center rounded-circle hover:bg-em-blue-light transition-colors"
                      >
                        <XMark />
                      </button>
                    </div>

                    <ul className="flex flex-col gap-5 items-start justify-start overflow-y-auto no-scrollbar py-2">
                      {menuItems.map((item) => {
                        return (
                          <li key={item.name}>
                            <LocalizedClientLink
                              href={item.href}
                              className={clx(
                                "text-2xl small:text-3xl leading-10 font-semibold hover:text-em-yellow transition-colors",
                                item.className
                              )}
                              onClick={close}
                              data-testid={item.testId}
                            >
                              {item.name}
                            </LocalizedClientLink>
                          </li>
                        )
                      })}
                    </ul>

                    <div className="flex flex-col gap-y-6">
                      {!!locales?.length && (
                        <div
                          className="flex justify-between items-center rounded-base px-3 py-2 bg-em-blue"
                          onMouseEnter={languageToggleState.open}
                          onMouseLeave={languageToggleState.close}
                        >
                          <LanguageSelect
                            toggleState={languageToggleState}
                            locales={locales}
                            currentLocale={currentLocale}
                          />
                          <ArrowRightMini
                            className={clx(
                              "transition-transform duration-150",
                              languageToggleState.state ? "-rotate-90" : ""
                            )}
                          />
                        </div>
                      )}
                      <div
                        className="flex justify-between items-center rounded-base px-3 py-2 bg-em-blue"
                        onMouseEnter={countryToggleState.open}
                        onMouseLeave={countryToggleState.close}
                      >
                        {regions && (
                          <CountrySelect
                            toggleState={countryToggleState}
                            regions={regions}
                          />
                        )}
                        <ArrowRightMini
                          className={clx(
                            "transition-transform duration-150",
                            countryToggleState.state ? "-rotate-90" : ""
                          )}
                        />
                      </div>
                      <Text className="flex justify-between txt-compact-small">
                        © 2026 Electro Mart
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
