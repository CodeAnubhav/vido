export function Footer() {
    return (
        <footer className="border-t border-glass-border bg-background/50 backdrop-blur-xl">
            <div className="container px-4 md:px-6 py-12 md:py-16">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
                    <div className="col-span-1 md:col-span-2">
                        <div className="flex items-center gap-2 mb-4">
                            <div className="size-8 rounded-full bg-linear-to-br from-primary-gradient-start to-primary-gradient-end flex items-center justify-center">
                                <span className="text-white font-bold text-lg">V</span>
                            </div>
                            <span className="font-bold text-xl tracking-tight">vido</span>
                        </div>
                        <p className="text-muted-foreground max-w-sm mb-6">
                            The all-in-one AI platform for creating and post-scheduling viral short-form content.
                        </p>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Product</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="hover:text-primary cursor-pointer transition-colors">Features</li>
                            <li className="hover:text-primary cursor-pointer transition-colors">Pricing</li>
                            <li className="hover:text-primary cursor-pointer transition-colors">Case Studies</li>
                            <li className="hover:text-primary cursor-pointer transition-colors">Reviews</li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold mb-4">Company</h4>
                        <ul className="space-y-2 text-sm text-muted-foreground">
                            <li className="hover:text-primary cursor-pointer transition-colors">About</li>
                            <li className="hover:text-primary cursor-pointer transition-colors">Blog</li>
                            <li className="hover:text-primary cursor-pointer transition-colors">Careers</li>
                            <li className="hover:text-primary cursor-pointer transition-colors">Contact</li>
                        </ul>
                    </div>
                </div>

                <div className="flex flex-col md:flex-row items-center justify-between pt-8 border-t border-border/50">
                    <p className="text-xs text-muted-foreground">
                        &copy; {new Date().getFullYear()} Vido AI. All rights reserved.
                    </p>
                    <div className="flex items-center gap-4 mt-4 md:mt-0">
                        <p className="text-xs text-muted-foreground hover:underline cursor-pointer">Privacy Policy</p>
                        <p className="text-xs text-muted-foreground hover:underline cursor-pointer">Terms of Service</p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
