{ pkgs }: {
  deps = [
    pkgs.nodejs_20
    pkgs.nodePackages.npm
    pkgs.rustc
    pkgs.cargo
    pkgs.rustfmt
    pkgs.libiconv
  ];
  
  env = {
    RUST_BACKTRACE = "1";
  };
}
