import {
  NavigationMenu,
  NavigationMenuContent,
  NavigationMenuIndicator,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuTrigger,
  NavigationMenuViewport,
} from "@/components/ui/navigation-menu"






function Nav(){
    return (
<header className="fixed inset-x-0 top-0 z-50 border-b bg-background/80 backdrop-blur">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4">
        {/* Brand */}
        <a href="/" className="text-sm font-semibold tracking-tight">
          meta-capstone
        </a>

        {/* Desktop menu */}
        <NavigationMenu className="hidden md:flex">
          <NavigationMenuList>
            {/* Item One */}
            <NavigationMenuItem>
              <NavigationMenuTrigger>Item One</NavigationMenuTrigger>
              <NavigationMenuContent className="p-4">
                <ul className="grid w-[320px] gap-2">
                  <li>
                    <NavigationMenuLink href="/one/a" className="block rounded-md p-2 hover:bg-accent">
                      Sub-link A
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink href="/one/b" className="block rounded-md p-2 hover:bg-accent">
                      Sub-link B
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Item Two */}
            <NavigationMenuItem>
              <NavigationMenuTrigger>Item Two</NavigationMenuTrigger>
              <NavigationMenuContent className="p-4">
                <ul className="grid w-[320px] gap-2">
                  <li>
                    <NavigationMenuLink href="/two/a" className="block rounded-md p-2 hover:bg-accent">
                      Sub-link A
                    </NavigationMenuLink>
                  </li>
                  <li>
                    <NavigationMenuLink href="/two/b" className="block rounded-md p-2 hover:bg-accent">
                      Sub-link B
                    </NavigationMenuLink>
                  </li>
                </ul>
              </NavigationMenuContent>
            </NavigationMenuItem>

            {/* Item Three – simple link (no dropdown) */}
            <NavigationMenuItem>
              <NavigationMenuLink
                href="/three"
                className="px-3 py-2 text-sm hover:underline"
              >
                Item Three
              </NavigationMenuLink>
            </NavigationMenuItem>
          </NavigationMenuList>
        </NavigationMenu>
      </div>
    </header>
  )
}

export default Nav;

