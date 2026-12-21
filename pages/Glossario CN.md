---
title: Glossario Calcolo Numerico
layout: page
share: true
tags:
  - flashcards
  - review
---
In particolare  
- [metodi iterativi lineari stazionali per soluzione di Ax=b](Glossario%2520CN.md##12.%2520Metodi%2520iterativi%2520lineari%2520stazionari%2520per%2520soluzione%2520di%2520Ax=b%2520idea%2520generale,%2520condizioni%2520per%2520la%2520consistenza,%2520possibili%2520vantaggi,%2520risultato%2520di%2520convergenza%2520generale%2520che%2520si%2520deduce%2520dal%2520lemma%2520delle%2520contrazioni)  
- [lemma contrazioni](Glossario%2520CN.md##11.%2520Punti%2520fissi,%2520lemma%2520delle%2520contrazioni%2520con%2520dimostrazione.)  
- [proiezioni ortogonali](Glossario%2520CN.md##)  
  
### 1. Sistema binario e sistema floating-point IEEE754 dei numeri macchina  
?  
Il sistema binario è un sistema di numerazione posizionale in base 2. Un numero intero x può essere rappresentato in base 2 come:  
$$x=\text{sign}(x)\sum\limits_{i=-\infty}^{+\infty}d_{i}\cdot2^{i}$$dove $$d_{i}\in\{0,1\}$$ sono le cifre binarie e $$\text{sign}(x)\in\{-1,+1\}$$ è il segno.  
  
Lo standard IEEE754 rappresenta i numeri reali in virgola mobile nella forma normalizzata: $$x=(-1)^{s}\cdot m\cdot2^{e}$$dove  
- $$s\in\{0,1\}$$ è il bit di segno  
- $$m=1.f_{1}f_{2}…f_{t}$$ è la mantissa normalizzata con $$1\leq m<2$$  
- e è l’esponente con $$e_{\min}\leq e\leq e_{\max}$$  
- t è il numero di bit per la mantissa frazionaria  
  
Per lo standard IEEE754 double precision:  
- 1 bit per il segno  
- 11 bit per l’esponente ($$e_{\min}=-1022,e_{\max}=1023$$)  
- 52 bit per la parte frazionaria della mantissa  
+++  
  
### 2. Errori assoluto e relativo, errore di rappresentazione  
?  
Dato un $$x\in\mathbb{R}^{n}$$ e una norma fissata $$\|\cdot\|$$ per $$\mathbb{R}^{n}$$, l'errore assoluto è$$err_{ass}(\tilde{x}):=\|x-\tilde{x}\|$$mentre l'errore relativo è$$err_{rel}(\tilde{x}):=\frac{\|x-\tilde{x}\|}{\|x\|}\qquad\text{se }\|x\|\neq0$$Gli errori di rappresentazione sono gli errori causati dalla rappresentazione dei numeri in un sistema limitato. In particolare, prendiamo in considerazione i floating point durante troncamento e arrotondamento.  
L'errore assoluto di rappresentazione è$$err_{ass}(fl(x))=|x-fl(x)|\leq\frac{\varepsilon_\text{MACH}}{2}|x|$$mentre l'errore relativo di rappresentazione è$$err_{rel}(fl(x)):=\frac{|x-fl(x)|}{|x|}\qquad\forall|x|\neq0$$Stimiamo l'errore di rappresentazione $$fl^{Tr/Ar}$$  
- Troncamento  
- Arrotondamento  
+++  
  
### 3. Operazioni macchina, loro (non) proprietà, precisione macchina  
?  
Per ogni operazione reale $$\ast$$, viene associata una operazione macchina $$\circledast$$ definita come$$x\circledast y=fl(fl(x)\ast fl(y))$$Alle operazioni macchina, non valgono le normali proprietà delle operazioni  
- non è commutativa  
- non è associativa  
- non distribuisce rispetto a $$\oplus$$  
- gli elementi neutri $$\oplus,\odot$$ non sono unici  
- non vale la proprietà di cancellazione  
  
Def. La **precisione macchina** è il più piccolo numero floating point positivo $$\varepsilon_{MACH}$$ per cui$$fl(1+\varepsilon_\text{MACH})\neq1$$è calcolato $$\varepsilon_\text{MACH}=2^{-t}=2^{1-t}/2$$  
(t è il numero di bit per mantissa frazionaria)  
+++  
  
### 4. Stabilità di un algoritmo, stabilità delle operazioni macchina e cancellazione numerica  
?  
Un algoritmo si dice **stabile** se "non amplifica in modo incontrollato gli errori presenti sui dati". Vogliamo una stima di stabilità $$err_{rel}(output)\leq C_{STAB}\cdot err_{rel}(input)$$  
La **cancellazione numerica** avviene quando sottraendo due numeri molto vicini tra loro $$x-y$$ si ha che $$x\approx y$$.  
  
La stabilità della somma:  
Siano $$x_{1},x_{2},…,x_{n}$$ numeri floating-point. L’errore relativo nel calcolare la somma $$S_{n}=\sum_{i=1}^{n}$$ è limitato da $$\frac{|S_{n}-\tilde{S}_{n}|}{|S_{n}|}\leq \frac{n\cdot\varepsilon_\text{MACH}}{1-n\cdot\varepsilon_{\text{MACH}}}\approx n\cdot\varepsilon_\text{MACH}$$per $$n\cdot\varepsilon_\text{MACH}<<1$$  
+++  
  
### 5. Problema matematico, buona posizione  
?  
Gli problemi matematici che affronteremo sono nella forma  
"Trovare $$\underset{\text{dominio}}{x\in X}:F(x,d)=0,\  \underset{\text{dati ammissibili}}{d\in D}$$"  
  
Un problema matematico è detto *ben posto* quando  
- ha la definizione del suo dominio e dei dati ammissibili  
- $$\forall d\in D,\quad\exists! x\in X:F(x,d)=0$$, soluzione unica  
- $$d\longmapsto x(d)$$ soluzione del problema è continua  
+++  
  
### 6. Condizionamento numerico assoluto e relativo di un problema ben posto  
?  
Un problema si dice ben condizionato se "una piccola variazione dei dati corrisponde a piccole variazioni della soluzione".  
  
CONDIZIONAMENTO ASSOLUTO  
*locale* (di ordine $$\alpha$$) in $d\in D$$$\lim_{\tilde{d}\rightarrow d}\sup\frac{|x(\tilde{d})-x(d)|}{|\tilde{d}-d|^{\alpha}}\leq k_{\alpha}(d)\qquad0<\alpha\leq1$$*globale* (di ordine $$\alpha$$) in D$$\sup_{d\in D}k_{\alpha}(d)\leq k_{\alpha}<+\infty$$  
CONDIZIONAMENTO RELATIVO  
$$\limsup_{\tilde{d}\rightarrow d}\frac{|x(\tilde{d})-x(d)|}{x(d)}\left(\frac{|d|}{|\tilde{d}-d|}\right)=k_{\alpha}^{rel}(d)$$  
  
Osservazione: Il buon condizionamento è una proprietà del problema, non del metodo di soluzione.  
+++  
  
### 7. Numero di condizionamento di una matrice e stima dell'errore relativo della soluzione di un sistema lineare con termine noto affetto da errore (con dimostrazione). Cosa succede se perturbiamo anche la matrice (no dimostrazione).  
?  
Per una matrice invertibile $$A\in\mathbb{R}^{n\times m}$$, il numero di condizionamento rispetto alla norma $$\|\cdot\|$$ è $$K(A)=\text{Cond}(A)=\|A\|\cdot\|A^{-1}\|$$Per la norma 2, $$K_{2}(A)=\frac{\sigma_{\max}(A)}{\sigma_{\min}(A)}$$ dove $$\sigma$$ sono i valori singoli.  
  
(Stima dell'errore, perturbazione del termine noto)  
Sia Ax=b un sistema lineare con A invertibile. Se $$\tilde{b}=b+\Delta b\text{ e }A\tilde{x}=\tilde{b}$$, allora$$\frac{\|x-\tilde{x}\|}{\|x\|}\leq K(A)\frac{\|\Delta b\|}{\|b\|}$$  
*Dimostrazione*  
In un sistema lineare $$Ax=b$$ con termine noto $$b$$ affetto da errore.  
$$\tilde{b}\approx b\qquad A\tilde{x}=\tilde{b}$$  
$$\tilde{b}=b+\Delta b\qquad\tilde{x}=x+\Delta x\qquad$$ voglio stimare l'errore relativo $$\dfrac{\|\Delta_{x}\|}{\|x\|}$$  
$$\begin{rcases}A(x+\Delta x)=b+\Delta b\\ Ax=b\end{rcases}\Rightarrow A(\Delta x)=\Delta b$$  
A è invertibile quindi $$\Delta x=A^{-1}\Delta b$$  
e in particolare $$\|\Delta x\|=\|A^{-1}\Delta b\|\leq\|A^{-1}\|\|\Delta b\|$$   
Da Ax=b abbiamo $$\|A\|\|x\|\geq\|b\|$$ quindi $\|x\|\leq\frac{\|b\|}{\|A\|}$$$\frac{\|\Delta x\|}{\|x\|}\leq\frac{\|A^{-1}\|\|\Delta b\|}{\|b\|/\|A\|}=\|A\|\|A^{-1}\|\frac{\|\Delta b\|}{\|b\|}=K(A)\frac{\|\Delta b\|}{\|b\|}$$  
In un sistema lineare $$Ax=b$$ dove sia A che b sono affetti da errore.  
$$(A+\Delta_{A})(x+\Delta x)=b+\Delta b$$  
$$(A+\Delta A)\Delta x=\cancel{b}+\Delta b-\cancel{Ax}-\Delta Ax$$  
+++  
  
### 8. Algoritmi di sostituzione avanti e sostituzione indietro, condizioni per l'applicabilità.  
Usabile solo se A è triangolare superiore o inferiore.  
$$x(n)=b(n)/A(n,n)$$  
  
### 9. Fattorizzazione LU senza pivoting: algoritmo, limitazioni alla sua applicabilità e problematiche numeriche  
?  
Data una matrice $$A\in\mathbb{R}^{n\times n}$$, la fattorizzazione LU consiste nel decomporre $$A=LU$$ dove L è triangolare inferiore con diagonale unitaria e U è triangolare superiore.  
  
Sia $$A\in\mathbb{R}^{n\times n}$$, la fattorizzazione A=LU esiste ed è unica se e solo se tutte le sottomatrici principali $$A_{k}$$ (formate dalle prime k righe e colonne) sono non singolari per k=1,2,...,n-1  
```  
Input: A R^(n*n)  
Output: L, U tali che A=LU  
  
A^(0) = A  
L^(0) = I_n  
per k = 1,2,...,n-1:  
	per i = k+1,...,n:  
		m_ik = a_ik^(k) / a_kk^(k)  
	u^(k) = [0,...,0, m_(k+1,k),...,m_nk]^T  
	L^(k) = L^(k-1) + u^(k)e_k^T  
	A^(k) = (1- u^(k)e_k^T)A^(k-1)  
U = A^(n-1)  
L = L^(n-1)  
```  
+++  
  
### 10. Algoritmo LU con pivoting parziale per righe "idea" del pivoting e sua motivazione, output dell'algoritmo (no dettagli dell'algoritmo)  
?  
Per migliorare la stabilità numerica, ad ogni passo k si sceglie come pivot. L'elemento di modulo massimo nella colonna k (dalla riga k in poi) quindi $$PA=LU$$  
dove P è la matrice delle permutazioni.  
+++  
  
### 11. Punti fissi, lemma delle contrazioni con dimostrazione.  
?  
Lemma delle contrazioni di Banach  
Sia $$F:\mathbb{R}^{n}\rightarrow\mathbb{R}^{n}$$ una contrazione, ovvero esiste $$L<1$$ tale che  
$$\|F(x)-F(y)\|\leq L\|x-y\|\quad\forall x,y\in\mathbb{R}^{n}$$  
allora:  
1. esiste un unico punto fisso $$x^{*}\in\mathbb{R}^{n}$$ tale che $$F(x^{*})=x^{*}$$  
2. per ogni $$x^{(0)}\in\mathbb{R}^{n}$$, la successione $$x^{(k+1)}=F(x^{(k)})$$ converge a $$x^{*}$$  
3. vale la stima dell'errore: $$\|x^{(k)}-x^{*}\|\leq L^{k}\|x^{(0)}-x^{*}\|$$  
  
*Dimostrazione*  
1. La successione è di Cauchy.  
Dato $$s^{(k)}=s^{(k+1)}-x^{(k)}$$ allora  
$$x^{(k+1)}-x^{(k)}=\sum\limits_{j=0}^{\ell-1}s^{(k+1)}\\\|s^{(k)}\|=\|F(x^{(k)})-F(x^{(k-1)})\|\leq L\|x^{(k)}-x^{(k-1)}\|=L\|s^{(k-1)}\|$$  
per induzione $$\|s^{(k)}\|\leq L^{k}\|s^{(0)}\|$$. Quindi  
$$\|x^{(k-1)}-x^{(k)}\|\leq\sum\limits_{j=0}^{\ell-1}\|s^{(k-1)}\|\leq\sum\limits_{j=0}^{\ell-1}L^{k+j}\|s^{(0)}\|\frac{1-L^{\ell}}{1-L}$$  
Poiché L<1, per k sufficientemente grande abbiamo $$\|x^{(k-\ell)}-x^{(k)}\|<\epsilon\quad\forall\epsilon>0,\ \forall\ell\geq0$$. Quindi la successione è di Cauchy.   
  
2. Il limite è punto fisso.  
Dato che $$\mathbb{R}^{n}$$ è completo, esiste $$x^{*}=\lim_{k\rightarrow\infty}x^{(k)}$$. Per continuità di F  
$$x^{*}=\lim_{k\rightarrow\infty}x^{(k+1)}=\lim_{k\rightarrow\infty}F(x^{(k)})=F(\lim_{k\rightarrow\infty}x^{(k)})=F(x^{*})$$  
  
3. Il punto fisso è unico.  
Siano $$x^{*},y^{*}$$ due punti fissi. Allora  
$$\|x^{*}-y^{*}\|=\|F(x^{*})-F(y^{*})\|\leq L\|x^{*}-y^{*}\|$$  
Poiché L<1, necessariamente $$\|x^{*}-y^{*}\|=0\text{ quindi }x^{*}=y^{*}$$.  
  
4. Stima dell'errore  
$$\|x^{(k+1)}-x^{*}\|=\|F(x^{(k)})-F(x^{*})\|\leq L\|x^{(k)}-x^{*}\|$$  
Per induzione: $$\|x^{(k)}-x^{*}\|\leq L^{k}\|x^{(0)}-x^{*}\|$$  
+++  
  
### 12. Metodi iterativi lineari stazionari per soluzione di Ax=b: idea generale, condizioni per la consistenza, possibili vantaggi, risultato di convergenza generale che si deduce dal lemma delle contrazioni  
?  
Idea: Creare una successione di approssimazione della soluzione in modo iterativo con basso costo computazionale della singola iterazione.  
  
Per risolvere Ax=b, un metodo iterativo lineare stazionario ha la forma $$x^{(k+1)}=Ex^{(k)}+q$$dove E è la matrice di iterazione e q è un vettore costante.  
  
$$\exists x^{*}\in\mathbb{R}^{n}:x^{(k)}\rightarrow x^{*}$$  
  
Questo metodo converge alla soluzione di Ax=b per ogni $$x^{(0)}$$ se e solo se il raggio spettale p(E) < 1.  
+++  
  
### 13. Metodo di Richardson: definizione, analisi della convergenza tramite norma e tramite proprietà spettrali (serie di Neumann).  
?  
Il metodo di Richardson per Ax=b è $$x^{(k+1)}=x^{(k)}+\alpha(b-Ax^{(k)})$$con parametro $$\alpha>0$$. La matrice di iterazione è $$E=1-\alpha A$$.  
  
Il metodo di Richardson converge se e solo se $$p(1-\alpha A)<1$$. Per matrici simmetriche definite positive con autovalori $$0<\lambda_{\min}\leq\lambda_{\max}$$, la scelta ottimale è $$\alpha_{opt}\frac{2}{\lambda_{\min}+\lambda_{\max}}$$  
+++  
  
### 14. Precondizionamento del metodo di Richardson e metodi di Jacobi e di Gauss Seidel  
?  
Decomponendo la matrice A=L+D+U (triangolare inferiore, diagonale e superiore), il metodo di Jacobi è $$x^{(k+1)}=-D^{-1}(L+U)x^{(k)}+D^{-1}b$$  
Il metodo Gauss-Seidel è $$x^{(k+1)}=-(D+L)^{-1}Ux^{(k)}+(D+L)^{-1}b$$  
+++  
  
### 15. Lemma dei cerchi di Gerschgorin e matrici strettamente diagonalmente dominanti, applicazione alla convergenza di Jacobi.  
?  
Gli autovalori di una matrice $$A=(a_{ij})$$ sono contenuti nell'unione dei cerchi $$G=\bigcup_{i=1}^{n}B(a_{ii},\sum\limits_{j\neq1}|a_{ij}|)$$dove $$B(c,r)=\{z\in\mathbb{C}:|z-c|\leq r\}$$.  
  
Se A è strettamente diagonalmente dominante per righe $$|a_{n}|>\sum\limits_{j\neq1}|a_{ij}|\qquad\forall i$$allora il metodo di Jacobi converge.  
+++  
  
### 16. Criteri di arresto per metodi iterativi per la soluzione di sistemi lineari: residuo relativo e step  
?  
Per il criterio del residuo relativo si arrestano le iterazioni quando $$r_{rel}^{(k)}=\frac{\|Ax^{(k)}-b\|}{\|b\|}<\text{toll}$$  
Per il criterio dello scarto si arrestano le iterazioni quando $$\|x^{(k+1)}-x^{(k)}\|<\text{toll}$$  
Per il criterio del residuo vale che $$\frac{\|x^{*}-x^{(k)}\|}{x^{*}}\leq K(A)\cdot r_{rel}^{(k)}$$  
+++  
  
### 17. Sistemi sovradeterminati esistenza e unicità della soluzione, minimi quadrati come generalizzazione del concetto di soluzione  
?  
Un sistema Ax=b con $$A\in\mathbb{R}^{m\times n},\ m>n$$, è sovradeterminato. In generale non ammette soluzione esatta.  
La soluzione ai minimi quadrati di Ax=b è $$x^{*}=\arg\min_{x\in\mathbb{R}^{n}}\|Ax-b\|_{2}^{2}$$  
+++  
  
### 18. Teorema delle proiezioni ortogonali ed equazioni normali con dimostrazione  
?  
Sia $$V_{n}$$ un sottospazio di dimensione finita di uno spazio con prodotto scalare. Per ogni f, esiste un unico $$p^{*}\in V_{n}$$ tale che $$\|f-p^{*}\|=\min_{p\in V_{n}}\|f-p\|$$Inoltre $$p^{*}$$ è caratterizzato dalla condizione di ortogonalità$$\langle f-p^*,v\rangle=0$$  
*Dimostrazione*  
Esistenza.  
Unicità.  
Caratterizzazione.  
+++  
\[Fine primo appello\]  
  
### 19. Metodo QR per la soluzione delle eq normali  
++  
  
### 20. Radici di un eq non lineare: condizioni per l'unicità, condizioni per l'esistenza e metodo di bisezione (con dimostrazione)  
### 21. Molteplicità di una radice. Condizionamento assoluto locale del calcolo di radici semplici e di molteplicità maggiore di uno  
Def "Molteplicità di una radice"  
  
- Caso delle radici doppie: Teorema di convergenza locale (geometrica) del metodo di [Newton](https://stem.elearning.unipd.it/mod/resource/view.php?id=978755 "Newton") per radici multiple (estensione per continuità della mappa di iterazione e della sua derivata ed applicazione del lemma delle contrazioni).  
- Stima della molteplicità di radice e metodo di [Newton](https://stem.elearning.unipd.it/mod/resource/view.php?id=978755 "Newton") modificato  
- Cenni a metodi [newton](https://stem.elearning.unipd.it/mod/resource/view.php?id=978755 "Newton")-like  
### Metodo di [Newton](https://stem.elearning.unipd.it/mod/resource/view.php?id=978755 "Newton") per radici semplici: definizione, interpretazione grafica, teorema di convergenza locale.  
  
Teorema: "convergenza locale per radici semplici"  
Dato un $$f\in\mathcal{C}^{2}([a,b])$$ e un $$x^{*}$$ radice semplice di $$f\in[a,b]$$, esiste un intorno I di $$x^{*}$$ tale che il metodo di Newton inizializzato con $$x_{0}\in I$$ converge a $$x^{*}$$. Inoltre si ha$$\lim_{k\rightarrow+\infty}\frac{|e_{k+1}|}{|e_{k+1}|^{2}}=\left|\frac{f''(x^{*})}{2f'(x^{*})}\right|$$  
*Dimostrazione*  
  
### 23. Metodo di [Newton](https://stem.elearning.unipd.it/mod/resource/view.php?id=978755 "Newton") come iterazione di punto fisso: buona definizione della mappa iterativa nel caso di radici semplici. Versione modificata del lemma delle contrazioni e applicazione alla convergenza del metodo di Newton per radici semplici.  
?  
Il metodo di Newton (o delle tangenti) è un metodo iterativo per trovare le radici di un'equazione non lineare f(x)=0. L'idea geometrica consiste nell'approssimare localmente la funzione f(x) con la sua retta tangente in un punto noto $$x^{(k)}$$, e trovare l'intersezione di quest'ultima con l'asse delle ascisse. Questa intersezione fornirà la nuova approssimazione $$x^{(k+1)}$$.  
  
La formula iterativa del metodo di Newton è  
$$x^{(k+1)}=x^{(k)}-\frac{f(x^{(k)})}{f'(x^{(k)})}$$  
*Algoritmo*  
1. Si sceglie una approssimazione iniziale $$x^{(0)}$$  
2. Per k=0,1,2,... si calcola $$x^{(k+1)}=x^{(k)}-\frac{f(x^{(k)})}{f'(x^{(k)})}$$  
3. Si continua fino alla convergenza o fino al raggiungimento del criterio di arresto.  
  
Per il lemma delle contrazioni, converge se $$|g'(x)|<1$$ in un intorno del punto fisso.  
+++  
  
### 23. Caso di radici multiple: convergenza lineare locale del metodo di Newton  
?  
Se la radice x* ha molteplicità m > 1 (ovvero f(x*)=0 e f'(x*)=0), le ipotesi del teorema di convergenza locale decadono.  
Il metodo converge ancora localmente ma a velocità *lineare*.  
  
E' possibile, se la molteplicità m è nota di ripristinare l'ordine di convergenza quadratica modificando la mappa di iterazione con il fattore correttivo m  
$$x^{(k+1)}=x^{(k)}-m\frac{f(x^{(k)})}{f'(x^{(k)})}$$  
+++  
  
### 23. Problema generale dell'interpolazione di dati e funzioni su uno spazio lineare di funzioni continue: linearità e sistema di Vandermonde  
?  
Dati $$n+1$$ punti distinti $$x_{i}\in[a,b]$$ (nodi di interpolazione) e $$y_{i}\in\mathbb{R}\text{ con }i=0,...n$$, trovare un polinomio $$p_{n}(x)$$ di grado al più n tale che  
$$p_n(x_{i})=y_{i}\quad i=0,...,n$$  
Questo polinomio interpolante esiste ed è unico.  
  
Allora   
  
Nella base monomiale $$\{1,x,x^{2},...,x^{n}\}$$, il problema di interpolazione porta al sistema lineare  
$$\left[\begin{matrix}1&x_{0}&x_{0}^{2}&...&x_{0}^{n}\\1&x_{1}&x_{1}^{2}&...&x_{1}^{n}\\ \vdots&\vdots&\vdots&&\vdots\\1&x_{n}&x_{n}^{2}&...&x_{n}^{n}\end{matrix}\right]\left[\begin{matrix}a_{0}\\ a_{1}\\ \vdots\\ a_{n}\end{matrix}\right]=\left[\begin{matrix}y_{0}\\ y_{1}\\ \vdots\\ y_{n}\end{matrix}\right]$$  
chiamato anche sistema di Vandermonde.  
+++  
  
### 23.  Invertibilità della matrice di Vandermonde (con dimostrazione nel caso algebrico e base monomiale)  
?  
La matrice di Vanermonde V è invertibile se e solo se i nodi $$x_{i}$$ sono tutti distinti. In tal caso  
$$\det(V)=\prod_{0\leq i<j\leq n}(x_{j}-x_{i})$$  
*Dimostrazione*  
Il determinante di Vandermonde può essere calcolato per induzione.   
Per n=1, $$\det\left[\begin{matrix}1& x_{0}\\ 1& x_{1}\end{matrix}\right]=x_{1}-x_{0}$$  
Per il caso generale, sottraendo dalla riga i la riga i-1 moltiplicata per $$x_{0}$$ (per $$i=n, n-1,...,1$$) si ottiene  
$$\det(V)=(x_{1}-x_{0})(x_{2}-x_{0})...(x_{n}-x_{0})\det(V_{n-1})$$  
dove $$V_{n-1}$$ è la matrice di Vandermonde di ordine n-1 con nodi $$x_{1},...,x_{n}$$. Continuando per induzione si arriva al risultato.  
+++  
  
### 23.  Base dei polinomi di Lagrange: definizione, uso, derivazione e calcolo  
?  
Per evitare la risoluzione del sistema lineare associato alla matrice di Vandermonde (spesso è mal condizionata), viene usata la base dei polinomi di Lagrange sono  
$$L_{i}(x)=\prod_{j=0,j\neq i}^{n}\frac{x-x_{j}}{x_{i}-x_{j}}\quad i=0,...,n$$  
Soddisfano $$L_{i}(x_{j})=\delta_{ij}$$ (delta di Kronecker).  
  
Il polinomio interpolante è la combinazione lineare dei polinomi di base di Lagrange, dove i coefficienti della combinazione sono i valori esatti ($$y_{j}$$) da interpolare  
$$p_{n}(x)=\sum\limits_{i=0}^{n}y_{i}L_{i}(x)$$  
+++  
  
### 23.  Stabilità dell'interpolazione rispetto a perturbazioni in norma uniforme: costante di Lebesgue  
?  
Siano $$p_{n}(x),\ \bar{p}_{n}(x)$$ i polinomi interpolanti calcolati rispettivamente sui dati esatti e sui dati perturbati.  
Si dice costante di Lebesgue $$\Lambda_{n}$$ associata ai nodi di interpolazione la quantità  
$$\Lambda_{n}=\max_{x\in[a,b]}\sum\limits_{j=0}^{n}|L_{j}(x)|$$  
La costante di Lebesgue fa da 'amplificatore' che comunica quanto un errore sui dati di partenza condizioni l'intero polinomio finale.  
  
Per il *teorema di stabilità dell'interpolazione* vale la stima dell'errore  
$$\|\bar{p}_{n}-p_{n}\|_{\infty}\leq\Lambda_{n}\max_{0\leq j\leq n}|\bar{y}_{j}-y_{j}|$$  
Quindi $$\Lambda_{n}$$ è il numero di condizionamento assoluto del problema.  
+++  
  
### 23.  Convergenza del polinomio interpolante: (cenni a teorema di Wierstrass) stima di Lebesgue considerazioni qualitative che ne discendono  
?  
  
La costante di Lebesgue può anche valutare l'errore della funziona originaria f(x) e il polinomio interpolante $$p_{n}(x)$$. Sia $$p_{n}^{*}$$ il miglior polinomio approssimante f di grado al più n in norma uniforme.  
  
Per il *teorema della stima di Lebesgue* vale la disuguaglianza  
$$\|f-p_{n}\|_{\infty}\leq(1+\Lambda_{n})\|f-p_{n}^{*}\|_{\infty}$$  
Questo teorema garantisce che l'errore di interpolazione è limitato dall'errore della miglior approssimazione possibile in assoluto, amplificato dal fattore di penalità $$(1+\Lambda_{n})$$.  
+++  
  
### 24. Nodi di Chebyshev e di Chebyshev lobatto vs nodi equispaziati  
?  
La crescita della costante $$\Lambda_{n}$$ determina la stabilità e dipende da come vengono posizionati i nodi:  
- **Nodi equispaziati**: $$\Lambda_{n}$$ cresce esponenzialmente. Causa il *fenomeno di Runge*, per alcune funzioni l'errore diverge, creando oscillazioni incontrollate vicino ai bordi per n elevato.  
- **Nodi di Chebyshev**: addensati verso gli estremi $$x_{j}=\cos(\frac{(2_{j}+1)\pi}{2(n+1)})$$. $$\Lambda_{n}$$ cresce logaritmicamente, garantendo stabilità ed evitando il fenomeno di Runge.  
+++  
  
24. Base dei polinomi di Chebyshev, qualche proprietà utile  
25. formula di rappresentazione dell'errore di interpolazione  
26. Approssimazione ai minimi quadrati condizioni per poter applicare il teorema delle proiezioni ortogonali  
27. Prodotti scalari e matrici simmetriche definite (o semidefinite positive) matrice Gramiana e teorema di Pitagora  
28. Calcolo di basi ortogonali e identità di Parseval  
29. Versione generale del teorema delle proiezioni ortogonali (no dim perchè uguale a qualla già fatta)  
?  
+++  
  
30. Approssimazione prodotta con il teorema delle proiezioni ortogonali, nucleo di riproduzione  
31. Stima alla Lebesgue dell'errore di approssimazione prodotta con il teorema delle proiezioni ortogonali  
32. Quadratura numerica: idea generale, quadratura interpolatoria, grado si esattezza, equazione dei momenti e pol di Lagrange    
      
33. Formule del trapezio e della parabola: calcolo dei pesi  
34. Rappresentazione dell'errore per formule del trapezio e della parabola semplici  
35. Stabilità della quadratura, importanza dei pesi positivi e conseguente necessità delle formule composte  
36. Formule composte dei trapezi e delle parabole (Cavalieri Simpson) definizione e rappresentazione dell'errore