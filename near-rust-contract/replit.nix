{ pkgs }: {
  deps = [
    pkgs.rustc
    pkgs.cargo
    pkgs.rustfmt
    pkgs.rust-analyzer
    pkgs.libiconv
  ];
  
  env = {
    RUST_BACKTRACE = "1";
  };
}
