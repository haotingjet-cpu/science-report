#
$pdf_mode = 4;

$lualatex = 'lualatex -shell-escape -file-line-error -halt-on-error -interaction=nonstopmode -synctex=1 %O %S';

$bibtex_use = 2;

$view = 'none';

$out_dir = 'build';
$biber = 'biber %O %S 2>&1 | grep -v "CONFIG_OPTSCOPE_BIBLATEX"';

$clean_ext = 'synctex.gz synctex.gz(busy) run.xml pyg tex.bak bbl bcf fdb_latexmk fls nav snm vrb';
